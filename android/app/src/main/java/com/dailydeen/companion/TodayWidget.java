package com.dailydeen.companion;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.os.Bundle;

public class TodayWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        // The hourly update also mends alarms the phone may have dropped.
        Alarms.schedule(context);
        Widgets.paint(context, TodayWidget.class);
    }

    @Override
    public void onAppWidgetOptionsChanged(
            Context context, AppWidgetManager manager, int id, Bundle options) {
        Widgets.paint(context, TodayWidget.class);
    }
}
