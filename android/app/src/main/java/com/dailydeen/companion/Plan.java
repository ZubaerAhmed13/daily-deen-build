package com.dailydeen.companion;

import android.content.Context;
import android.graphics.Color;
import android.util.AtomicFile;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Comparator;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * The prayer times of the year ahead, written by the app's page. Alarms and
 * widgets work from this file alone, so neither needs the page or internet.
 */
final class Plan {
    static final int PRAYERS = 5;
    static final int DHUHR = 1;
    static final int MAGHRIB = 3;
    static final int NOW = 0;
    static final int SOON = 1;

    /** One moment at which the phone has something to do. */
    static final class Event {
        final long when;
        final int kind;
        final int prayer;
        final int day;

        Event(long when, int kind, int prayer, int day) {
            this.when = when;
            this.kind = kind;
            this.prayer = prayer;
            this.day = day;
        }
    }

    private final JSONObject data;
    private final JSONArray days;

    private Plan(JSONObject data) throws JSONException {
        this.data = data;
        days = data.getJSONArray("days");
        if (data.getInt("v") != 1
                || data.getJSONArray("names").length() != PRAYERS
                || data.getJSONArray("modes").length() != PRAYERS) {
            throw new JSONException("Not a prayer plan");
        }
    }

    private static AtomicFile file(Context context) {
        return new AtomicFile(new File(context.getFilesDir(), "plan.json"));
    }

    static synchronized void write(Context context, String json) throws JSONException, IOException {
        new Plan(new JSONObject(json));
        AtomicFile file = file(context);
        FileOutputStream out = file.startWrite();
        try {
            out.write(json.getBytes(StandardCharsets.UTF_8));
            file.finishWrite(out);
        } catch (IOException error) {
            file.failWrite(out);
            throw error;
        }
    }

    /** The saved plan, or null while none has been made. */
    static synchronized Plan read(Context context) {
        try {
            return new Plan(
                    new JSONObject(new String(file(context).readFully(), StandardCharsets.UTF_8)));
        } catch (IOException | JSONException error) {
            return null;
        }
    }

    boolean on() {
        return data.optBoolean("on");
    }

    /** The adhan should be heard although the phone is on silent. */
    boolean evenSilent() {
        return data.optBoolean("evenSilent");
    }

    String mode(int prayer) {
        return on() ? data.optJSONArray("modes").optString(prayer, "off") : "off";
    }

    int before() {
        return on() ? data.optInt("before") : 0;
    }

    String voice() {
        return data.optString("voice");
    }

    String name(int prayer) {
        return data.optJSONArray("names").optString(prayer);
    }

    String text(String key) {
        JSONObject texts = data.optJSONObject("text");
        return texts == null ? "" : texts.optString(key);
    }

    int color(String key, int fallback) {
        JSONObject colors = data.optJSONObject("colors");
        try {
            return colors == null ? fallback : Color.parseColor(colors.optString(key));
        } catch (IllegalArgumentException error) {
            return fallback;
        }
    }

    long at(int day, int prayer) {
        JSONObject entry = days.optJSONObject(day);
        JSONArray times = entry == null ? null : entry.optJSONArray("at");
        return times == null ? 0 : times.optLong(prayer);
    }

    String time(int day, int prayer) {
        JSONObject entry = days.optJSONObject(day);
        JSONArray times = entry == null ? null : entry.optJSONArray("t");
        return times == null ? "" : times.optString(prayer);
    }

    /** The Islamic date shown with a day; it moves on at Maghrib. */
    String hijri(int day, long now) {
        long maghrib = at(day, MAGHRIB);
        JSONObject entry = days.optJSONObject(maghrib > 0 && now >= maghrib ? day + 1 : day);
        return entry == null ? "" : entry.optString("h");
    }

    /** The day this moment falls on: the one whose Dhuhr is on this date. */
    int today(long now) {
        Calendar date = Calendar.getInstance();
        date.setTimeInMillis(now);
        int year = date.get(Calendar.YEAR);
        int of = date.get(Calendar.DAY_OF_YEAR);
        for (int day = 0; day < days.length(); day++) {
            date.setTimeInMillis(at(day, DHUHR));
            if (date.get(Calendar.YEAR) == year && date.get(Calendar.DAY_OF_YEAR) == of) {
                return day;
            }
        }
        return -1;
    }

    /** Special days here or near, the main one first; empty on other days. */
    String[] special(int day, long now) {
        long maghrib = at(day, MAGHRIB);
        JSONObject entry = days.optJSONObject(day);
        JSONArray lines =
                entry == null
                        ? null
                        : entry.optJSONArray(maghrib > 0 && now >= maghrib ? "e" : "d");
        String[] found = new String[lines == null ? 0 : lines.length()];
        for (int i = 0; i < found.length; i++) {
            found[i] = lines.optString(i);
        }
        return found;
    }

    /** The first prayer after this moment, or null when the plan has run out. */
    Event next(long now) {
        for (int day = 0; day < days.length(); day++) {
            for (int prayer = 0; prayer < PRAYERS; prayer++) {
                long at = at(day, prayer);
                if (at > now) {
                    return new Event(at, NOW, prayer, day);
                }
            }
        }
        return null;
    }

    /** What comes after this moment, soonest first. */
    List<Event> upcoming(long now, int most) {
        List<Event> events = new ArrayList<>();
        long lead = before() * 60_000L;
        for (int day = 0; day < days.length() && events.size() < most; day++) {
            for (int prayer = 0; prayer < PRAYERS; prayer++) {
                long at = at(day, prayer);
                if (at == 0) {
                    continue;
                }
                if (at > now) {
                    events.add(new Event(at, NOW, prayer, day));
                }
                if (lead > 0 && at - lead > now && !"off".equals(mode(prayer))) {
                    events.add(new Event(at - lead, SOON, prayer, day));
                }
            }
        }
        events.sort(Comparator.comparingLong((Event event) -> event.when));
        return events;
    }

    /** The last moment this plan knows about. */
    long until() {
        for (int day = days.length() - 1; day >= 0; day--) {
            for (int prayer = PRAYERS - 1; prayer >= 0; prayer--) {
                if (at(day, prayer) > 0) {
                    return at(day, prayer);
                }
            }
        }
        return 0;
    }
}
