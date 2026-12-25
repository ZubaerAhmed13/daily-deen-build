package com.dailydeen.companion;

import android.Manifest;
import android.app.NotificationManager;
import android.appwidget.AppWidgetManager;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ComponentName;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.Settings;
import android.text.format.DateFormat;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import java.io.IOException;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** What the app's pages may ask of the phone. */
final class Bridge {
    private final MainActivity app;
    private final Voice voice;

    Bridge(MainActivity app) {
        this.app = app;
        voice = new Voice(app);
    }

    void close() {
        voice.close();
    }

    /** What the phone allows at this moment. */
    @JavascriptInterface
    public String info(String adhan) throws JSONException {
        return new JSONObject()
                .put("version", 3)
                .put("clock24", DateFormat.is24HourFormat(app))
                .put("tag", MainActivity.prefs(app).getString("tag", ""))
                .put("sdk", Build.VERSION.SDK_INT)
                .put("notifications", app.getSystemService(NotificationManager.class).areNotificationsEnabled())
                .put(
                        "location",
                        app.allowed(Manifest.permission.ACCESS_COARSE_LOCATION)
                                || app.allowed(Manifest.permission.ACCESS_FINE_LOCATION))
                .put("exact", Alarms.exact(app))
                .put(
                        "battery",
                        app.getSystemService(PowerManager.class)
                                .isIgnoringBatteryOptimizations(app.getPackageName()))
                .put("adhan", AdhanFiles.ready(app, String.valueOf(adhan)))
                .put(
                        "widgets",
                        app.getSystemService(AppWidgetManager.class).isRequestPinAppWidgetSupported())
                .toString();
    }

    @JavascriptInterface
    public void call(String name, String json) {
        app.runOnUiThread(
                () -> {
                    if (!app.trusted()) {
                        return;
                    }
                    try {
                        run(name, new JSONObject(json));
                    } catch (JSONException | IOException | ActivityNotFoundException error) {
                        MainActivity.send("failed", name);
                    }
                });
    }

    private void run(String name, JSONObject data) throws JSONException, IOException {
        switch (name) {
            case "plan":
                Plan.write(app, data.toString());
                MainActivity.prefs(app).edit().putString("tag", data.optString("tag")).apply();
                Alarms.schedule(app);
                Widgets.paint(app);
                break;
            case "adhan":
                fetch(data.getString("voice"));
                break;
            case "play":
                app.startForegroundService(AdhanService.play(app, data.getString("title"), ""));
                break;
            case "stop":
                AdhanService.stop(app);
                break;
            case "test":
                Alarms.test(app, 10);
                break;
            case "notifications":
                notifications();
                break;
            case "settings":
                settings(data.getString("page"));
                break;
            case "widget":
                app.getSystemService(AppWidgetManager.class)
                        .requestPinAppWidget(
                                new ComponentName(
                                        app,
                                        "today".equals(data.getString("kind"))
                                                ? TodayWidget.class
                                                : NextPrayerWidget.class),
                                null,
                                null);
                break;
            case "look":
                app.look(
                        Color.parseColor(data.getString("bar")),
                        Color.parseColor(data.getString("page")),
                        data.getBoolean("dark"));
                break;
            case "media":
                ListeningService.update(app, data);
                break;
            case "voice":
                voice.find();
                break;
            case "say":
                voice.say(
                        data.getString("id"),
                        data.getString("text"),
                        (float) data.optDouble("rate", 1));
                break;
            case "hush":
                voice.hush();
                break;
            case "copy":
                app.getSystemService(ClipboardManager.class)
                        .setPrimaryClip(ClipData.newPlainText("Daily Deen", data.getString("text")));
                break;
            case "share":
                share(data);
                break;
            case "file":
                file(data);
                break;
            case "print":
                app.getSystemService(PrintManager.class)
                        .print(
                                data.getString("title"),
                                app.web().createPrintDocumentAdapter(data.getString("title")),
                                new PrintAttributes.Builder().build());
                break;
            default:
                throw new JSONException("Unknown");
        }
    }

    private void fetch(String voice) {
        new Thread(
                        () -> {
                            boolean ready = AdhanFiles.fetch(app.getApplicationContext(), voice);
                            MainActivity.send(ready ? "adhan-ready" : "adhan-missing", voice);
                        })
                .start();
    }

    private void notifications() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
                && !app.allowed(Manifest.permission.POST_NOTIFICATIONS)) {
            app.requestPermissions(
                    new String[] {Manifest.permission.POST_NOTIFICATIONS}, MainActivity.ASK_NOTICES);
        } else {
            MainActivity.send(
                    "notifications",
                    app.getSystemService(NotificationManager.class).areNotificationsEnabled());
        }
    }

    private void settings(String page) {
        Uri self = Uri.parse("package:" + app.getPackageName());
        Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, self);
        if ("notifications".equals(page)) {
            intent =
                    new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                            .putExtra(Settings.EXTRA_APP_PACKAGE, app.getPackageName());
        } else if ("exact".equals(page) && Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            intent = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, self);
        }
        app.startActivity(intent);
    }

    private static byte[] content(JSONObject file) throws JSONException {
        return Base64.decode(file.getString("data"), Base64.DEFAULT);
    }

    private void share(JSONObject data) throws JSONException, IOException {
        Intent intent = new Intent(Intent.ACTION_SEND).setType("text/plain");
        String text = (data.optString("text") + "\n" + data.optString("url")).trim();
        if (!text.isEmpty()) {
            intent.putExtra(Intent.EXTRA_TEXT, text);
        }
        if (!data.optString("title").isEmpty()) {
            intent.putExtra(Intent.EXTRA_TITLE, data.getString("title"));
        }
        JSONArray files = data.optJSONArray("files");
        if (files != null && files.length() > 0) {
            JSONObject file = files.getJSONObject(0);
            Uri uri = SharedFiles.lend(app, file.getString("name"), content(file));
            intent.setType(file.getString("type"))
                    .putExtra(Intent.EXTRA_STREAM, uri)
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    .setClipData(ClipData.newRawUri("", uri));
        }
        app.startActivity(Intent.createChooser(intent, null));
    }

    private void file(JSONObject data) throws JSONException, IOException {
        String name = data.getString("name");
        String type = data.getString("type").split(";")[0].trim();
        byte[] content = content(data);
        if ("text/calendar".equals(type)) {
            Uri uri = SharedFiles.lend(app, name, content);
            try {
                app.startActivity(
                        new Intent(Intent.ACTION_VIEW)
                                .setDataAndType(uri, type)
                                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
                return;
            } catch (ActivityNotFoundException noCalendar) {
                // Saved like any other file instead.
            }
        }
        app.save(name, type, content);
    }
}
