package com.dailydeen.companion;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioManager;

/** A prayer time has come, or the phone's clock has changed under the plan. */
public class PrayerReceiver extends BroadcastReceiver {
    private static final long LATE = 15 * 60_000L;
    private static final long DAY = 86_400_000L;

    @Override
    public void onReceive(Context context, Intent intent) {
        if (Alarms.PRAYER.equals(intent.getAction())) {
            Plan plan = Plan.read(context);
            long when = intent.getLongExtra("when", 0);
            if (plan != null && System.currentTimeMillis() - when < LATE) {
                arrive(context, plan, intent.getIntExtra("kind", 0), intent.getIntExtra("prayer", 0), when);
            }
            if (plan != null) {
                renew(context, plan);
            }
        }
        Alarms.schedule(context);
        Widgets.paint(context);
    }

    private void arrive(Context context, Plan plan, int kind, int prayer, long when) {
        String name = plan.name(prayer);
        if (kind == Alarms.TEST) {
            sound(context, plan, plan.text("test"), "", true);
            return;
        }
        // The plan may have changed since this alarm was set.
        long lead = kind == Plan.SOON ? plan.before() * 60_000L : 0;
        Plan.Event event = plan.next(when + lead - 1);
        String mode = plan.mode(prayer);
        if (event == null
                || event.prayer != prayer
                || event.when != when + lead
                || "off".equals(mode)) {
            return;
        }
        String time = plan.time(event.day, prayer);
        if (kind == Plan.SOON) {
            quiet(context, String.format(plan.text("soon"), name, plan.before()), time);
        } else if ("adhan".equals(mode)) {
            sound(context, plan, String.format(plan.text("now"), name), time, false);
        } else {
            quiet(context, String.format(plan.text("now"), name), time);
        }
    }

    private void quiet(Context context, String title, String text) {
        Notices.show(
                context,
                Notices.PRAYER_ID,
                Notices.prayer(context, Notices.PRAYER, title, text).build());
    }

    private void sound(Context context, Plan plan, String title, String text, boolean test) {
        AudioManager audio = context.getSystemService(AudioManager.class);
        boolean silent = audio.getRingerMode() != AudioManager.RINGER_MODE_NORMAL;
        // Never into a phone call, nor over a phone its owner has silenced.
        if (audio.getMode() != AudioManager.MODE_NORMAL
                || (silent && !plan.evenSilent() && !test)) {
            quiet(context, title, text);
            return;
        }
        try {
            context.startForegroundService(AdhanService.play(context, title, text));
        } catch (RuntimeException refused) {
            quiet(context, title, text);
        }
    }

    /** A year passes; the owner hears once a day when the plan nears its end. */
    private void renew(Context context, Plan plan) {
        long now = System.currentTimeMillis();
        SharedPreferences prefs = MainActivity.prefs(context);
        if (!plan.on()
                || plan.until() - now > 7 * DAY
                || now - prefs.getLong("renew", 0) < DAY) {
            return;
        }
        prefs.edit().putLong("renew", now).apply();
        Notices.show(
                context,
                Notices.RENEW_ID,
                Notices.prayer(context, Notices.PRAYER, plan.text("renew"), "").build());
    }
}
