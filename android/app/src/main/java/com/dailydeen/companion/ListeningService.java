package com.dailydeen.companion;

import android.app.Notification;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.drawable.Icon;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Keeps the page's recitation going behind other apps and a locked screen, and
 * gives it the phone's usual media controls.
 */
public class ListeningService extends Service {
    private static final String DO = "do";
    private static final long REST = 10 * 60_000L;

    private static ListeningService running;
    private static JSONObject latest;

    private final Handler main = new Handler(Looper.getMainLooper());
    private final Runnable rest = this::stopSelf;
    private MediaSession session;

    static boolean playing() {
        return running != null && "playing".equals(latest.optString("state"));
    }

    /** What the page is playing now. Call on the main thread. */
    static void update(Context context, JSONObject state) {
        latest = state;
        if ("none".equals(state.optString("state"))) {
            stop(context);
        } else if (running != null) {
            running.paint();
        } else if ("playing".equals(state.optString("state"))) {
            try {
                context.startForegroundService(new Intent(context, ListeningService.class));
            } catch (RuntimeException refused) {
                // It still plays while the app is in front.
            }
        }
    }

    static void stop(Context context) {
        context.stopService(new Intent(context, ListeningService.class));
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        session = new MediaSession(this, "Daily Deen");
        session.setCallback(
                new MediaSession.Callback() {
                    @Override
                    public void onPlay() {
                        ask("play", -1);
                    }

                    @Override
                    public void onPause() {
                        ask("pause", -1);
                    }

                    @Override
                    public void onStop() {
                        ask("stop", -1);
                    }

                    @Override
                    public void onSkipToNext() {
                        ask("nexttrack", -1);
                    }

                    @Override
                    public void onSkipToPrevious() {
                        ask("previoustrack", -1);
                    }

                    @Override
                    public void onSeekTo(long position) {
                        ask("seekto", position);
                    }
                });
        session.setSessionActivity(Notices.open(this, null));
        session.setActive(true);
        running = this;
    }

    private static void ask(String action, long position) {
        JSONObject wish = new JSONObject();
        try {
            wish.put("action", action);
            if (position >= 0) {
                wish.put("seekTime", position / 1000.0);
            }
        } catch (JSONException impossible) {
            return;
        }
        MainActivity.send("media", wish);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int id) {
        paint();
        String wish = intent == null ? null : intent.getStringExtra(DO);
        if (wish != null) {
            ask(wish, -1);
        }
        return START_NOT_STICKY;
    }

    private void paint() {
        if (latest == null) {
            latest = new JSONObject();
        }
        boolean plays = "playing".equals(latest.optString("state"));
        String title = latest.optString("title", getString(R.string.app_name));
        String artist = latest.optString("artist");
        long length = Math.round(latest.optDouble("duration", 0) * 1000);
        MediaMetadata.Builder about =
                new MediaMetadata.Builder()
                        .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                        .putString(MediaMetadata.METADATA_KEY_ARTIST, artist);
        if (length > 0) {
            about.putLong(MediaMetadata.METADATA_KEY_DURATION, length);
        }
        session.setMetadata(about.build());
        session.setPlaybackState(
                new PlaybackState.Builder()
                        .setActions(
                                PlaybackState.ACTION_PLAY
                                        | PlaybackState.ACTION_PAUSE
                                        | PlaybackState.ACTION_PLAY_PAUSE
                                        | PlaybackState.ACTION_STOP
                                        | PlaybackState.ACTION_SKIP_TO_NEXT
                                        | PlaybackState.ACTION_SKIP_TO_PREVIOUS
                                        | (length > 0 ? PlaybackState.ACTION_SEEK_TO : 0))
                        .setState(
                                plays ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED,
                                Math.round(latest.optDouble("position", 0) * 1000),
                                plays ? (float) latest.optDouble("rate", 1) : 0)
                        .build());
        Notices.channels(this);
        Notification notice =
                new Notification.Builder(this, Notices.LISTENING)
                        .setSmallIcon(R.drawable.ic_moon)
                        .setColor(getColor(R.color.brand))
                        .setContentTitle(title)
                        .setContentText(artist)
                        .setContentIntent(Notices.open(this, null))
                        .setVisibility(Notification.VISIBILITY_PUBLIC)
                        .setOngoing(plays)
                        .setShowWhen(false)
                        .addAction(button(R.drawable.ic_previous, "previoustrack", 1))
                        .addAction(
                                plays
                                        ? button(R.drawable.ic_pause, "pause", 2)
                                        : button(R.drawable.ic_play, "play", 3))
                        .addAction(button(R.drawable.ic_next, "nexttrack", 4))
                        .setStyle(
                                new Notification.MediaStyle()
                                        .setMediaSession(session.getSessionToken())
                                        .setShowActionsInCompactView(0, 1, 2))
                        .build();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            startForeground(
                    Notices.LISTENING_ID,
                    notice,
                    ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        } else {
            startForeground(Notices.LISTENING_ID, notice);
        }
        main.removeCallbacks(rest);
        if (!plays) {
            main.postDelayed(rest, REST);
        }
    }

    private Notification.Action button(int picture, String wish, int code) {
        PendingIntent press =
                PendingIntent.getService(
                        this,
                        code,
                        new Intent(this, ListeningService.class).putExtra(DO, wish),
                        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        return new Notification.Action.Builder(Icon.createWithResource(this, picture), wish, press)
                .build();
    }

    @Override
    public void onTaskRemoved(Intent root) {
        stopSelf();
    }

    @Override
    public void onDestroy() {
        running = null;
        main.removeCallbacks(rest);
        session.release();
        super.onDestroy();
    }
}
