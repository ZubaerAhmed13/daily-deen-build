package com.dailydeen.companion;

import android.app.Notification;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.drawable.Icon;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import java.io.IOException;

/** Plays the adhan, with the app open or closed, until it ends or is stopped. */
public class AdhanService extends Service {
    private static final String STOP = "stop";
    private static final AudioAttributes SOUND =
            new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                    .build();

    private MediaPlayer player;
    private AudioFocusRequest focus;
    private String title = "";
    private String text = "";

    static Intent play(Context context, String title, String text) {
        return new Intent(context, AdhanService.class)
                .putExtra("title", title)
                .putExtra("text", text);
    }

    static void stop(Context context) {
        context.stopService(new Intent(context, AdhanService.class));
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int id) {
        if (intent == null || STOP.equals(intent.getAction())) {
            stopSelf();
            return START_NOT_STICKY;
        }
        title = intent.getStringExtra("title");
        text = intent.getStringExtra("text");
        Plan plan = Plan.read(this);
        foreground(plan);
        release();
        if (plan == null || !start(plan.voice(), true)) {
            fallback();
        }
        return START_NOT_STICKY;
    }

    private void foreground(Plan plan) {
        PendingIntent stop =
                PendingIntent.getService(
                        this,
                        0,
                        new Intent(this, AdhanService.class).setAction(STOP),
                        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        String label = plan == null ? "Stop" : plan.text("stop");
        Notification notice =
                Notices.prayer(this, Notices.ADHAN, title, text)
                        .setCategory(Notification.CATEGORY_ALARM)
                        .setOngoing(true)
                        .setAutoCancel(false)
                        .setDeleteIntent(stop)
                        .addAction(
                                new Notification.Action.Builder(
                                                Icon.createWithResource(this, R.drawable.ic_stop),
                                                label,
                                                stop)
                                        .build())
                        .build();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(
                    Notices.PRAYER_ID,
                    notice,
                    ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(Notices.PRAYER_ID, notice);
        }
    }

    private boolean start(String voice, boolean mayFallBack) {
        try {
            begin(
                    AdhanFiles.ready(this, voice)
                            ? Uri.fromFile(AdhanFiles.file(this, voice))
                            : Uri.parse(voice),
                    mayFallBack,
                    false);
            return true;
        } catch (IOException | RuntimeException error) {
            release();
            return false;
        }
    }

    /** Without a recording at hand the phone's own alarm sound calls instead. */
    private void fallback() {
        try {
            Uri tone = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM);
            if (tone == null) {
                tone = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            }
            begin(tone, false, true);
        } catch (IOException | RuntimeException error) {
            ended();
        }
    }

    private void begin(Uri source, boolean mayFallBack, boolean brief) throws IOException {
        AudioManager audio = getSystemService(AudioManager.class);
        focus =
                new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
                        .setAudioAttributes(SOUND)
                        .setOnAudioFocusChangeListener(
                                change -> {
                                    // A call or another alarm has taken over.
                                    if (change == AudioManager.AUDIOFOCUS_LOSS
                                            || change == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT) {
                                        ended();
                                    }
                                })
                        .build();
        audio.requestAudioFocus(focus);
        MediaPlayer fresh = new MediaPlayer();
        player = fresh;
        fresh.setAudioAttributes(SOUND);
        fresh.setWakeMode(this, PowerManager.PARTIAL_WAKE_LOCK);
        fresh.setDataSource(this, source);
        fresh.setOnPreparedListener(
                ready -> {
                    ready.start();
                    MainActivity.send("adhan", "playing");
                    if (brief) {
                        // Alarm sounds repeat for ever; this one calls and rests.
                        mainHandler().postDelayed(this::ended, 12_000);
                    }
                });
        fresh.setOnCompletionListener(done -> ended());
        fresh.setOnErrorListener(
                (broken, what, extra) -> {
                    release();
                    if (mayFallBack) {
                        fallback();
                    } else {
                        ended();
                    }
                    return true;
                });
        fresh.prepareAsync();
    }

    private android.os.Handler mainHandler() {
        return new android.os.Handler(getMainLooper());
    }

    /** The sound is over; which prayer it was stays readable for a while. */
    private void ended() {
        if (player == null && focus == null) {
            return;
        }
        release();
        stopForeground(STOP_FOREGROUND_REMOVE);
        Notices.show(
                this,
                Notices.PRAYER_ID,
                Notices.prayer(this, Notices.ADHAN, title, text).setOnlyAlertOnce(true).build());
        stopSelf();
    }

    private void release() {
        if (player != null) {
            player.release();
            player = null;
        }
        if (focus != null) {
            getSystemService(AudioManager.class).abandonAudioFocusRequest(focus);
            focus = null;
        }
    }

    @Override
    public void onDestroy() {
        release();
        MainActivity.send("adhan", "stopped");
        super.onDestroy();
    }
}
