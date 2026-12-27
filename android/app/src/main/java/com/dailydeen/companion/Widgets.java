package com.dailydeen.companion;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.graphics.Color;
import android.os.SystemClock;
import android.view.View;
import android.widget.RemoteViews;

/** Draws the Home Screen widgets from the saved plan. */
final class Widgets {
    private static final int[] NAMES = {R.id.name0, R.id.name1, R.id.name2, R.id.name3, R.id.name4};
    private static final int[] TIMES = {R.id.time0, R.id.time1, R.id.time2, R.id.time3, R.id.time4};
    private static final int[] CHIPS = {R.id.chip0, R.id.chip1, R.id.chip2, R.id.chip3, R.id.chip4};

    private static final int[] SPECIAL = {R.id.special0, R.id.special1};

    /** Room for the next prayer in large type above the row of five. */
    private static final int ROOMY = 135;

    /** Room for the special days on a line of their own as well. */
    private static final int SPACIOUS = 155;

    private Widgets() {}

    static void paint(Context context) {
        paint(context, NextPrayerWidget.class);
        paint(context, TodayWidget.class);
    }

    static void paint(Context context, Class<? extends AppWidgetProvider> kind) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        ComponentName name = new ComponentName(context, kind);
        if (manager == null || manager.getAppWidgetIds(name).length == 0) {
            return;
        }
        Plan plan = Plan.read(context);
        long now = System.currentTimeMillis();
        Plan.Event next = plan == null ? null : plan.next(now);
        if (kind == NextPrayerWidget.class) {
            manager.updateAppWidget(name, nextPrayer(context, plan, next, now));
            return;
        }
        for (int id : manager.getAppWidgetIds(name)) {
            int height =
                    manager.getAppWidgetOptions(id)
                            .getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT);
            manager.updateAppWidget(
                    id, today(context, plan, next, now, height == 0 ? SPACIOUS : height));
        }
    }

    private static RemoteViews frame(Context context, int layout, Plan plan, Plan.Event next) {
        RemoteViews views = new RemoteViews(context.getPackageName(), layout);
        int back = plan == null ? context.getColor(R.color.brand) : plan.color("back", 0xFF174C3F);
        int soft = plan == null ? 0xFFD9E5DF : plan.color("soft", 0xFFD9E5DF);
        views.setInt(R.id.back, "setColorFilter", back);
        views.setOnClickPendingIntent(R.id.widget, Notices.open(context, "today"));
        views.setTextColor(R.id.label, soft);
        views.setTextColor(R.id.left, soft);
        if (next == null) {
            views.setTextViewText(R.id.label, context.getString(R.string.widget_empty));
            views.setViewVisibility(R.id.left, View.GONE);
            return views;
        }
        views.setViewVisibility(R.id.left, View.VISIBLE);
        views.setChronometerCountDown(R.id.left, true);
        views.setChronometer(
                R.id.left,
                SystemClock.elapsedRealtime() + next.when - System.currentTimeMillis(),
                plan.text("left"),
                true);
        return views;
    }

    private static RemoteViews nextPrayer(
            Context context, Plan plan, Plan.Event next, long now) {
        RemoteViews views = frame(context, R.layout.widget_next, plan, next);
        if (next == null) {
            views.setTextViewText(R.id.name, context.getString(R.string.app_name));
            views.setTextViewText(R.id.time, "");
            return views;
        }
        int text = plan.color("text", Color.WHITE);
        // A special day takes the place of the words "Next prayer".
        String[] special = plan.special(plan.today(now), now);
        views.setTextViewText(R.id.label, special.length > 0 ? special[0] : plan.text("next"));
        views.setTextViewText(R.id.name, plan.name(next.prayer));
        views.setTextViewText(R.id.time, plan.time(next.day, next.prayer));
        views.setTextColor(R.id.name, text);
        views.setTextColor(R.id.time, text);
        return views;
    }

    /** The day the next prayer belongs to: after Isha that is tomorrow. */
    private static RemoteViews today(
            Context context, Plan plan, Plan.Event next, long now, int height) {
        boolean roomy = height >= ROOMY;
        boolean spacious = height >= SPACIOUS;
        RemoteViews views = frame(context, R.layout.widget_today, plan, next);
        views.setViewVisibility(R.id.large, roomy && next != null ? View.VISIBLE : View.GONE);
        String[] special =
                next == null ? new String[0] : plan.special(plan.today(now), now);
        for (int i = 0; i < SPECIAL.length; i++) {
            boolean shown = spacious && i < special.length;
            views.setViewVisibility(SPECIAL[i], shown ? View.VISIBLE : View.GONE);
            if (shown) {
                views.setTextViewText(SPECIAL[i], special[i]);
                views.setTextColor(SPECIAL[i], plan.color("chip", 0xFFECDBAD));
            }
        }
        if (next != null) {
            int text = plan.color("text", Color.WHITE);
            // A lower widget has one line for the date or the special day.
            boolean named = !spacious && special.length > 0;
            views.setTextViewText(
                    R.id.label, named ? special[0] : plan.hijri(next.day, now));
            views.setTextViewText(R.id.name, plan.name(next.prayer));
            views.setTextViewText(R.id.time, plan.time(next.day, next.prayer));
            views.setTextColor(R.id.name, text);
            views.setTextColor(R.id.time, text);
        }
        for (int i = 0; i < Plan.PRAYERS; i++) {
            boolean marked = next != null && next.prayer == i;
            views.setViewVisibility(CHIPS[i], marked ? View.VISIBLE : View.INVISIBLE);
            views.setTextViewText(NAMES[i], next == null ? "" : plan.name(i));
            views.setTextViewText(TIMES[i], next == null ? "" : plan.time(next.day, i));
            if (next != null) {
                views.setInt(CHIPS[i], "setColorFilter", plan.color("chip", 0xFFECDBAD));
                int ink = plan.color("chipText", 0xFF174C3F);
                views.setTextColor(NAMES[i], marked ? ink : plan.color("soft", 0xFFD9E5DF));
                views.setTextColor(TIMES[i], marked ? ink : plan.color("text", Color.WHITE));
            }
        }
        return views;
    }
}
