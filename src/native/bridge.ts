/**
 * The Android app shows these pages and lends them the phone: alarms, widgets,
 * the share sheet and its media controls. In a browser `native` is null.
 */
interface Bridge {
  info(voice: string): string;
  call(name: string, json: string): void;
}
export const native =
  (globalThis as { DeenNative?: Bridge }).DeenNative ?? null;

export const ask = (name: string, data: object = {}) =>
  native?.call(name, JSON.stringify(data));

/** Answers and news from the phone. */
export function hear(
  type: string,
  work: (value: unknown) => void,
  signal?: AbortSignal,
) {
  addEventListener(
    "deen-native",
    (event) => {
      const { detail } = event as CustomEvent<{ type: string; value: unknown }>;
      if (detail.type === type) work(detail.value);
    },
    { signal },
  );
}

async function packed(file: Blob, name: string) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let text = "";
  for (let i = 0; i < bytes.length; i += 32768)
    text += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return { name, type: file.type, data: btoa(text) };
}
export const keepFile = async (file: Blob, name: string) =>
  ask("file", await packed(file, name));

/** The parts of the web a phone's web view leaves out, given by the app. */
function lend() {
  const page = document.documentElement;
  const give = (name: string, value: unknown) =>
    Object.defineProperty(navigator, name, { value, configurable: true });
  give("canShare", () => true);
  give("share", async (data: ShareData) =>
    ask("share", {
      ...data,
      files: await Promise.all(
        (data.files ?? []).map((file) => packed(file, file.name)),
      ),
    }),
  );
  window.print = () => ask("print", { title: document.title });

  // The bars around the page take its colour.
  const meta = document.querySelector('meta[name="theme-color"]')!;
  const look = () =>
    ask("look", {
      bar: meta.getAttribute("content"),
      page: getComputedStyle(page).getPropertyValue("--look-bg").trim(),
      dark: page.dataset.companionTone === "dark",
    });
  new MutationObserver(look).observe(meta, { attributeFilter: ["content"] });

  const handlers: Partial<
    Record<MediaSessionAction, MediaSessionActionHandler | null>
  > = {};
  let position: MediaPositionState = {},
    sent = "",
    from = 0,
    waiting = false;
  /** The phone counts along by itself, so only real changes are told. */
  const tell = () => {
    waiting = false;
    const { metadata, playbackState: state } = session;
    const about = {
      state,
      title: metadata?.title,
      artist: metadata?.artist,
      duration: position.duration ?? 0,
      rate: position.playbackRate ?? 1,
    };
    const key = JSON.stringify(about);
    const now = position.position ?? 0;
    const clock = performance.now() / 1000;
    const expected = state === "playing" ? clock * about.rate - from : from;
    if (key === sent && Math.abs(now - expected) < 2) return;
    sent = key;
    from = state === "playing" ? clock * about.rate - now : now;
    ask("media", { ...about, position: now });
  };
  const soon = () => {
    if (!waiting) setTimeout(tell);
    waiting = true;
  };
  let metadata: MediaMetadata | null = null,
    playbackState: MediaSessionPlaybackState = "none";
  const session = {
    get metadata() {
      return metadata;
    },
    set metadata(value) {
      metadata = value;
      soon();
    },
    get playbackState() {
      return playbackState;
    },
    set playbackState(value) {
      if (value !== playbackState) soon();
      playbackState = value;
    },
    setPositionState(value: MediaPositionState = {}) {
      position = value;
      soon();
    },
    setActionHandler(
      action: MediaSessionAction,
      work: MediaSessionActionHandler | null,
    ) {
      handlers[action] = work;
    },
  };
  give("mediaSession", session);
  (window as { MediaMetadata: unknown }).MediaMetadata = class {
    constructor(about: MediaMetadataInit) {
      Object.assign(this, about);
    }
  };
  hear("media", (wish) => {
    const detail = wish as MediaSessionActionDetails;
    handlers[detail.action]?.(detail);
  });

  // Copying, the state of the location permission, and the Arabic voice.
  give("clipboard", {
    writeText: async (text: string) => ask("copy", { text }),
  });
  give("permissions", {
    query: async () => ({
      state: JSON.parse(native!.info("")).location ? "granted" : "prompt",
    }),
  });
  let arabic = "",
    turn = 0,
    speaking: Record<string, unknown> | null = null;
  const voices = Object.assign(new EventTarget(), {
    getVoices: () => (arabic ? [{ lang: arabic, localService: true }] : []),
    speak(speech: Record<string, unknown>) {
      speaking = speech;
      const { text, rate } = speech;
      ask("say", { id: String(++turn), text, rate });
    },
    cancel() {
      if (speaking) ask("hush");
      speaking = null;
    },
  });
  Object.assign(window, {
    SpeechSynthesisUtterance: class {
      text: string;
      constructor(text: string) {
        this.text = text;
      }
    },
  });
  Object.defineProperty(window, "speechSynthesis", { value: voices });
  hear("voice", (lang) => {
    arabic = String(lang);
    voices.dispatchEvent(new Event("voiceschanged"));
  });
  hear("speech", (news) => {
    const { id, state } = news as { id: string; state: string };
    const work = speaking?.["on" + state];
    if (id === String(turn) && typeof work === "function") work();
  });
  setTimeout(() => ask("voice"), 2500);

  hear("open", (route) => (location.hash = String(route)));
}
if (native) lend();
