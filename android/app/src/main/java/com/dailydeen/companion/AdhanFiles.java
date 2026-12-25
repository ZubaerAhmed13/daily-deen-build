package com.dailydeen.companion;

import android.content.Context;
import android.net.Uri;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Adhan recordings, fetched once and kept so they sound without internet. */
final class AdhanFiles {
    private static final String HOST = "cdn.aladhan.com";
    private static final int LARGEST = 12_000_000;

    private AdhanFiles() {}

    static File file(Context context, String voice) {
        String name = Uri.parse(voice).getLastPathSegment();
        return new File(
                context.getFilesDir(),
                "adhan-" + (name == null ? "none" : name.replaceAll("[^A-Za-z0-9.-]", "_")));
    }

    static boolean ready(Context context, String voice) {
        return allowed(voice) && file(context, voice).length() > 0;
    }

    static boolean allowed(String voice) {
        Uri uri = Uri.parse(voice);
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getHost());
    }

    /** Call away from the main thread. */
    static synchronized boolean fetch(Context context, String voice) {
        if (!allowed(voice)) {
            return false;
        }
        if (ready(context, voice)) {
            return true;
        }
        File part = new File(context.getCacheDir(), "adhan.part");
        try {
            HttpURLConnection link = (HttpURLConnection) new URL(voice).openConnection();
            link.setConnectTimeout(15_000);
            link.setReadTimeout(20_000);
            try (InputStream in = link.getInputStream();
                    FileOutputStream out = new FileOutputStream(part)) {
                long expected = link.getContentLengthLong();
                byte[] buffer = new byte[32_768];
                long total = 0;
                for (int n; (n = in.read(buffer)) > 0; ) {
                    total += n;
                    if (total > LARGEST) {
                        return false;
                    }
                    out.write(buffer, 0, n);
                }
                if (total < 10_000 || (expected > 0 && total != expected)) {
                    return false;
                }
            } finally {
                link.disconnect();
            }
            return part.renameTo(file(context, voice));
        } catch (IOException error) {
            return false;
        }
    }
}
