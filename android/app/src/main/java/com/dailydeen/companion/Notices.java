package com.dailydeen.companion;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;

/** Everything the app writes in the notification shade. */
final class Notices {
    static final String ADHAN = "adhan";
    static final String PRAYER = "prayer";
    static final String LISTENING = "listening";
    static final int PRAYER_ID = 1;
    static final int LISTENING_ID = 2;
    static final int RENEW_ID = 3;
    private static final long HOUR = 3_600_000L;

    private Notices() {}

    static void channels(Context context) {
        NotificationManager manager = manager(context);
        // The adhan is played by the app itself, so its channel stays quiet.
        NotificationChannel adhan =
                new NotificationChannel(
                        ADHAN,
                        context.getString(R.string.channel_adhan),
                        NotificationManager.IMPORTANCE_HIGH);
        adhan.setSound(null, null);
        adhan.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        NotificationChannel prayer =
                new NotificationChannel(
                        PRAYER,
                        context.getString(R.string.channel_prayer),
                        NotificationManager.IMPORTANCE_HIGH);
        prayer.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        NotificationChannel listening =
                new NotificationChannel(
                        LISTENING,
                        context.getString(R.string.channel_listening),
                        NotificationManager.IMPORTANCE_LOW);
        listening.setShowBadge(false);
        manager.createNotificationChannel(adhan);
        manager.createNotificationChannel(prayer);
        manager.createNotificationChannel(listening);
    }

    static NotificationManager manager(Context context) {
        return context.getSystemService(NotificationManager.class);
    }

    static PendingIntent open(Context context, String route) {
        Intent intent =
                new Intent(context, MainActivity.class)
                        .setAction(Intent.ACTION_VIEW)
                        .putExtra("route", route);
        return PendingIntent.getActivity(
                context,
                route == null ? 0 : route.hashCode(),
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static Notification.Builder prayer(
            Context context, String channel, String title, String text) {
        channels(context);
        return new Notification.Builder(context, channel)
                .setSmallIcon(R.drawable.ic_moon)
                .setColor(context.getColor(R.color.brand))
                .setContentTitle(title)
                .setContentText(text)
                .setCategory(Notification.CATEGORY_REMINDER)
                .setVisibility(Notification.VISIBILITY_PUBLIC)
                .setContentIntent(open(context, "today"))
                .setAutoCancel(true)
                .setTimeoutAfter(HOUR);
    }

    static void show(Context context, int id, Notification notice) {
        manager(context).notify(id, notice);
    }
}
