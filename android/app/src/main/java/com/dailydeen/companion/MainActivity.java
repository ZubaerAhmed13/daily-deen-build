package com.dailydeen.companion;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.GeolocationPermissions;
import android.webkit.JsResult;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.window.OnBackInvokedDispatcher;
import java.io.IOException;
import java.io.OutputStream;
import java.lang.ref.WeakReference;
import org.json.JSONObject;

/** The app's one screen: the Daily Deen pages, with the phone behind them. */
public class MainActivity extends Activity {
    private static final String ADDRESS = "https://islamic-companion-beta.vercel.app/";
    private static final String EMPTY = "about:blank";
    private static final int ASK_PLACE = 1;
    static final int ASK_NOTICES = 2;
    private static final int CHOOSE_FILE = 3;
    private static final int SAVE_FILE = 4;
    private static final int ASK_CAMERA = 5;

    private static WeakReference<MainActivity> current = new WeakReference<>(null);

    private Uri home;
    private WebView web;
    private Bridge bridge;
    private View top;
    private View bottom;
    private View cover;
    private View offline;
    private boolean failed;
    private boolean emptied;
    private PermissionRequest cameraAnswer;
    private String placeOrigin;
    private GeolocationPermissions.Callback placeAnswer;
    private ValueCallback<Uri[]> chosen;
    private byte[] saving;

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("app", MODE_PRIVATE);
    }

    /** Tells the page something, if there is one. */
    static void send(String type, Object value) {
        MainActivity activity = current.get();
        if (activity == null) {
            return;
        }
        activity.runOnUiThread(
                () -> {
                    if (activity.web == null) {
                        return;
                    }
                    try {
                        String detail =
                                new JSONObject().put("type", type).put("value", value).toString();
                        activity.web.evaluateJavascript(
                                "window.dispatchEvent(new CustomEvent('deen-native',{detail:"
                                        + detail.replace("\u2028", "").replace("\u2029", "")
                                        + "}))",
                                null);
                    } catch (org.json.JSONException impossible) {
                        // Nothing to tell.
                    }
                });
    }

    private boolean testing() {
        return (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        current = new WeakReference<>(this);
        String address = testing() ? getIntent().getStringExtra("address") : null;
        home = Uri.parse(address == null ? ADDRESS : address);
        String route = getIntent().getStringExtra("route");
        Notices.channels(this);
        build();
        int plain = getColor(R.color.page);
        look(
                prefs(this).getInt("bar", plain),
                prefs(this).getInt("page", plain),
                prefs(this).getBoolean("dark", night()));
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            getOnBackInvokedDispatcher()
                    .registerOnBackInvokedCallback(
                            OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        if (state != null) {
            // The phone had closed the app: back to the page it was on.
            route = state.getString("route");
        }
        web.loadUrl(home + (route == null ? "" : "#" + route));
        // Alarms are set again on every start, whatever happened to them.
        Alarms.schedule(this);
        Widgets.paint(this);
    }

    private boolean night() {
        return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK)
                == Configuration.UI_MODE_NIGHT_YES;
    }

    private void build() {
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        top = new View(this);
        bottom = new View(this);
        FrameLayout middle = new FrameLayout(this);
        web = new WebView(this);
        ViewGroup.LayoutParams full =
                new ViewGroup.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT);
        middle.addView(web, full);
        ImageView moon = new ImageView(this);
        moon.setImageResource(R.mipmap.ic_launcher);
        moon.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        FrameLayout waiting = new FrameLayout(this);
        int size = dp(84);
        waiting.addView(moon, new FrameLayout.LayoutParams(size, size, Gravity.CENTER));
        cover = waiting;
        middle.addView(cover, full);
        offline = getLayoutInflater().inflate(R.layout.offline, middle, false);
        offline.setVisibility(View.GONE);
        ((Button) offline.findViewById(R.id.again))
                .setOnClickListener(view -> again());
        middle.addView(offline, full);
        page.addView(top, new LinearLayout.LayoutParams(-1, 0));
        page.addView(middle, new LinearLayout.LayoutParams(-1, 0, 1));
        page.addView(bottom, new LinearLayout.LayoutParams(-1, 0));
        setContentView(page);
        edges(page);
        settings();
    }

    private void again() {
        failed = false;
        offline.setVisibility(View.GONE);
        cover.setVisibility(View.VISIBLE);
        web.loadUrl(home.toString());
    }

    /** Android draws apps under its bars; the page stays between them. */
    private void edges(View page) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) {
            page.setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        } else {
            getWindow().setDecorFitsSystemWindows(false);
        }
        page.setOnApplyWindowInsetsListener(
                (view, insets) -> {
                    int left;
                    int right;
                    int above;
                    int below;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                        Insets bars =
                                insets.getInsets(
                                        WindowInsets.Type.systemBars()
                                                | WindowInsets.Type.displayCutout());
                        left = bars.left;
                        right = bars.right;
                        above = bars.top;
                        below =
                                Math.max(
                                        bars.bottom,
                                        insets.getInsets(WindowInsets.Type.ime()).bottom);
                    } else {
                        left = insets.getSystemWindowInsetLeft();
                        right = insets.getSystemWindowInsetRight();
                        above = insets.getSystemWindowInsetTop();
                        below = insets.getSystemWindowInsetBottom();
                    }
                    view.setPadding(left, 0, right, 0);
                    height(top, above);
                    height(bottom, below);
                    return Build.VERSION.SDK_INT >= Build.VERSION_CODES.R
                            ? WindowInsets.CONSUMED
                            : insets.consumeSystemWindowInsets();
                });
    }

    private static void height(View view, int value) {
        ViewGroup.LayoutParams params = view.getLayoutParams();
        if (params.height != value) {
            params.height = value;
            view.setLayoutParams(params);
        }
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    /** The colour around the page follows the look chosen in the app. */
    void look(int bar, int page, boolean dark) {
        prefs(this).edit().putInt("bar", bar).putInt("page", page).putBoolean("dark", dark).apply();
        getWindow().getDecorView().setBackgroundColor(page);
        for (View view : new View[] {bottom, cover, offline, web}) {
            view.setBackgroundColor(page);
        }
        top.setBackgroundColor(bar);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            int light =
                    WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                            | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            WindowInsetsController bars = getWindow().getInsetsController();
            if (bars != null) {
                bars.setSystemBarsAppearance(dark ? 0 : light, light);
            }
        } else {
            View root = (View) top.getParent();
            int light =
                    View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
                            | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            int flags = root.getSystemUiVisibility();
            root.setSystemUiVisibility(dark ? flags & ~light : flags | light);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            getWindow().setNavigationBarContrastEnforced(false);
        }
    }

    private void settings() {
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setGeolocationEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        // The app has its own text sizes; the pages look as they do in a browser.
        settings.setTextZoom(100);
        settings.setUserAgentString(settings.getUserAgentString() + " DailyDeenApp/1");
        WebView.setWebContentsDebuggingEnabled(testing());
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        bridge = new Bridge(this);
        web.addJavascriptInterface(bridge, "DeenNative");
        web.setWebViewClient(new Pages());
        web.setWebChromeClient(new Asks());
    }

    private boolean ours(Uri uri) {
        return home.getScheme().equals(uri.getScheme())
                && String.valueOf(home.getAuthority()).equals(uri.getAuthority());
    }

    /** Only this app's own pages may use the phone through the bridge. */
    boolean trusted() {
        String url = web == null ? null : web.getUrl();
        return url != null && ours(Uri.parse(url));
    }

    private final class Pages extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            if (ours(request.getUrl())) {
                return false;
            }
            if (request.isForMainFrame()) {
                outside(request.getUrl());
            }
            return true;
        }

        @Override
        public void onReceivedError(
                WebView view, WebResourceRequest request, WebResourceError error) {
            if (request.isForMainFrame()) {
                failed = true;
                cover.setVisibility(View.GONE);
                offline.setVisibility(View.VISIBLE);
                // Android's own error page must never show through.
                emptied = true;
                view.loadUrl(EMPTY);
            }
        }

        @Override
        public void onPageCommitVisible(WebView view, String url) {
            if (!failed && ours(Uri.parse(url))) {
                if (emptied) {
                    emptied = false;
                    view.clearHistory();
                }
                cover.setVisibility(View.GONE);
                offline.setVisibility(View.GONE);
            }
        }

        @Override
        public void onPageFinished(WebView view, String url) {
            onPageCommitVisible(view, url);
        }

        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            // The phone ran short of memory: start the page afresh.
            ((ViewGroup) view.getParent()).removeView(view);
            view.destroy();
            web = null;
            ListeningService.stop(MainActivity.this);
            recreate();
            return true;
        }
    }

    private void outside(Uri uri) {
        String scheme = String.valueOf(uri.getScheme());
        if (!scheme.matches("https?|mailto|tel|geo")) {
            return;
        }
        try {
            startActivity(
                    new Intent(Intent.ACTION_VIEW, uri).addCategory(Intent.CATEGORY_BROWSABLE));
        } catch (ActivityNotFoundException nobody) {
            // Nothing on this phone opens it.
        }
    }

    private final class Asks extends WebChromeClient {
        @Override
        public void onGeolocationPermissionsShowPrompt(
                String origin, GeolocationPermissions.Callback callback) {
            if (allowed(Manifest.permission.ACCESS_COARSE_LOCATION)
                    || allowed(Manifest.permission.ACCESS_FINE_LOCATION)) {
                callback.invoke(origin, true, false);
                return;
            }
            placeOrigin = origin;
            placeAnswer = callback;
            requestPermissions(
                    new String[] {
                        Manifest.permission.ACCESS_COARSE_LOCATION,
                        Manifest.permission.ACCESS_FINE_LOCATION
                    },
                    ASK_PLACE);
        }

        /** The page wants the camera: the owner has just pressed Scan. */
        @Override
        public void onPermissionRequest(PermissionRequest request) {
            boolean camera =
                    request.getResources().length == 1
                            && PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(
                                    request.getResources()[0]);
            if (!camera || !ours(request.getOrigin())) {
                request.deny();
            } else if (allowed(Manifest.permission.CAMERA)) {
                request.grant(request.getResources());
            } else {
                if (cameraAnswer != null) {
                    cameraAnswer.deny();
                }
                cameraAnswer = request;
                requestPermissions(new String[] {Manifest.permission.CAMERA}, ASK_CAMERA);
            }
        }

        @Override
        public void onPermissionRequestCanceled(PermissionRequest request) {
            if (cameraAnswer == request) {
                cameraAnswer = null;
            }
        }

        @Override
        public boolean onJsAlert(WebView view, String url, String message, JsResult result) {
            return ask(message, result, false);
        }

        @Override
        public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
            return ask(message, result, true);
        }

        @Override
        public boolean onJsBeforeUnload(
                WebView view, String url, String message, JsResult result) {
            result.confirm();
            return true;
        }

        private boolean ask(String message, JsResult result, boolean choice) {
            AlertDialog.Builder dialog =
                    new AlertDialog.Builder(MainActivity.this)
                            .setMessage(message)
                            .setPositiveButton(R.string.ok, (box, which) -> result.confirm())
                            .setOnCancelListener(box -> result.cancel());
            if (choice) {
                dialog.setNegativeButton(R.string.cancel, (box, which) -> result.cancel());
            }
            dialog.show();
            return true;
        }

        @Override
        public boolean onShowFileChooser(
                WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
            if (chosen != null) {
                chosen.onReceiveValue(null);
            }
            chosen = callback;
            // Phones label saved files differently, so none is greyed out.
            String[] kinds = params.getAcceptTypes();
            boolean picture = kinds.length == 1 && "image/*".equals(kinds[0]);
            Intent pick =
                    new Intent(Intent.ACTION_GET_CONTENT)
                            .addCategory(Intent.CATEGORY_OPENABLE)
                            .setType(picture ? "image/*" : "*/*");
            try {
                startActivityForResult(pick, CHOOSE_FILE);
            } catch (ActivityNotFoundException nobody) {
                chosen = null;
                return false;
            }
            return true;
        }
    }

    boolean allowed(String permission) {
        return checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED;
    }

    /** Lets the owner choose where a file made in the app is kept. */
    void save(String name, String type, byte[] content) {
        saving = content;
        try {
            startActivityForResult(
                    new Intent(Intent.ACTION_CREATE_DOCUMENT)
                            .addCategory(Intent.CATEGORY_OPENABLE)
                            .setType(type)
                            .putExtra(Intent.EXTRA_TITLE, name),
                    SAVE_FILE);
        } catch (ActivityNotFoundException nobody) {
            saving = null;
        }
    }

    WebView web() {
        return web;
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] names, int[] results) {
        super.onRequestPermissionsResult(code, names, results);
        boolean granted = false;
        for (int result : results) {
            granted |= result == PackageManager.PERMISSION_GRANTED;
        }
        if (code == ASK_PLACE && placeAnswer != null) {
            placeAnswer.invoke(placeOrigin, granted, false);
            placeAnswer = null;
        } else if (code == ASK_CAMERA && cameraAnswer != null) {
            if (granted) {
                cameraAnswer.grant(cameraAnswer.getResources());
            } else {
                cameraAnswer.deny();
            }
            cameraAnswer = null;
        } else if (code == ASK_NOTICES) {
            send("notifications", granted);
        }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (code == CHOOSE_FILE && chosen != null) {
            chosen.onReceiveValue(uri == null ? null : new Uri[] {uri});
            chosen = null;
        } else if (code == SAVE_FILE && saving != null) {
            byte[] content = saving;
            saving = null;
            if (uri == null) {
                return;
            }
            try (OutputStream out = getContentResolver().openOutputStream(uri, "wt")) {
                out.write(content);
            } catch (IOException | RuntimeException error) {
                send("save-failed", true);
            }
        }
    }

    private void back() {
        if (web != null && offline.getVisibility() != View.VISIBLE && web.canGoBack()) {
            web.goBack();
        } else {
            moveTaskToBack(true);
        }
    }

    @Override
    @SuppressLint("GestureBackNavigation") // Only Android 12 and older come here.
    public void onBackPressed() {
        back();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        String wanted = intent.getStringExtra("route");
        if (wanted != null) {
            send("open", wanted);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        if (web != null && trusted()) {
            state.putString("route", Uri.parse(web.getUrl()).getFragment());
        }
    }

    @Override
    protected void onStart() {
        super.onStart();
        if (web != null) {
            web.onResume();
            if (failed) {
                again();
            }
        }
        send("shown", true);
    }

    @Override
    protected void onStop() {
        super.onStop();
        // A recitation goes on behind other apps; anything else rests.
        if (web != null && !ListeningService.playing()) {
            web.onPause();
        }
    }

    @Override
    protected void onDestroy() {
        ListeningService.stop(this);
        bridge.close();
        if (current.get() == this) {
            current = new WeakReference<>(null);
        }
        if (web != null) {
            ((ViewGroup) web.getParent()).removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
