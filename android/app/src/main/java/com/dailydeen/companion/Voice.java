package com.dailydeen.companion;

import android.content.Context;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import java.util.Locale;
import org.json.JSONException;
import org.json.JSONObject;

/** The phone's own Arabic voice, for duas that have no recording. */
final class Voice {
    private static final Locale ARABIC = new Locale("ar", "SA");

    private final Context context;
    private TextToSpeech speech;
    private boolean ready;

    Voice(Context context) {
        this.context = context.getApplicationContext();
    }

    /** Tells the page whether there is an Arabic voice. */
    void find() {
        if (speech != null) {
            answer();
            return;
        }
        speech =
                new TextToSpeech(
                        context,
                        status -> {
                            ready =
                                    status == TextToSpeech.SUCCESS
                                            && speech.setLanguage(ARABIC)
                                                    >= TextToSpeech.LANG_AVAILABLE;
                            answer();
                        });
        speech.setOnUtteranceProgressListener(
                new UtteranceProgressListener() {
                    @Override
                    public void onStart(String id) {
                        tell(id, "start");
                    }

                    @Override
                    public void onDone(String id) {
                        tell(id, "end");
                    }

                    @Override
                    @SuppressWarnings("deprecation")
                    public void onError(String id) {
                        tell(id, "error");
                    }
                });
    }

    private void answer() {
        MainActivity.send("voice", ready ? "ar-SA" : "");
    }

    private static void tell(String id, String state) {
        try {
            MainActivity.send("speech", new JSONObject().put("id", id).put("state", state));
        } catch (JSONException impossible) {
            // Nothing to tell.
        }
    }

    void say(String id, String text, float rate) {
        if (!ready
                || speech.setSpeechRate(rate) == TextToSpeech.ERROR
                || speech.speak(text, TextToSpeech.QUEUE_FLUSH, new Bundle(), id)
                        == TextToSpeech.ERROR) {
            tell(id, "error");
        }
    }

    void hush() {
        if (speech != null) {
            speech.stop();
        }
    }

    void close() {
        if (speech != null) {
            speech.shutdown();
            speech = null;
            ready = false;
        }
    }
}
