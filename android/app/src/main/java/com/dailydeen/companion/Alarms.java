package com.dailydeen.companion;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.util.List;

/** Wakes the phone at each prayer. Several are set, so one lost is only one. */
final class Alarms {
    static final String PRAYER = "com.dailydeen.companion.PRAYER";
    static final int TEST = 2;
    private static final int AHEAD = 12;
    private static final int TEST_CODE = 100;

    private Alarms() {}

    static boolean exact(Context context) {
        return Build.VERSION.SDK_INT < Build.VERSION_CODES.S
                || context.getSystemService(AlarmManager.class).canScheduleExactAlarms();
    }

    static void schedule(Context context) {
        AlarmManager alarms = context.getSystemService(AlarmManager.class);
        Plan plan = Plan.read(context);
        List<Plan.Event> events =
                plan == null ? null : plan.upcoming(System.currentTimeMillis(), AHEAD);
        for (int i = 0; i < AHEAD; i++) {
            if (events != null && i < events.size()) {
                Plan.Event event = events.get(i);
                set(context, alarms, event.when, pending(context, i, event.kind, event.prayer, event.when));
            } else {
                alarms.cancel(pending(context, i, 0, 0, 0));
            }
        }
    }

    /** The same way a real prayer arrives, a few seconds from now. */
    static void test(Context context, int seconds) {
        long when = System.currentTimeMillis() + seconds * 1000L;
        set(
                context,
                context.getSystemService(AlarmManager.class),
                when,
                pending(context, TEST_CODE, TEST, 0, when));
    }

    private static void set(Context context, AlarmManager alarms, long when, PendingIntent work) {
        if (exact(context)) {
            alarms.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, work);
        } else {
            alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, work);
        }
    }

    private static PendingIntent pending(
            Context context, int code, int kind, int prayer, long when) {
        Intent intent =
                new Intent(context, PrayerReceiver.class)
                        .setAction(PRAYER)
                        .putExtra("kind", kind)
                        .putExtra("prayer", prayer)
                        .putExtra("when", when);
        return PendingIntent.getBroadcast(
                context,
                code,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }
}
