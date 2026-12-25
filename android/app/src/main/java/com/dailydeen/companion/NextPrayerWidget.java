package com.dailydeen.companion;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;

public class NextPrayerWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        // The hourly update also mends alarms the phone may have dropped.
        Alarms.schedule(context);
        Widgets.paint(context, NextPrayerWidget.class);
    }
}
