import { BN } from "./bangla-text.ts";
import { getLanguage } from "../core/language.ts";
const EXTRA: [RegExp, (...args: string[]) => string][] = [];
export function translateText(input: string): string {
  if (getLanguage() !== "bn") return input;
  const key = input.trim();
  let value = BN[key];
  if (!value) {
    const patterns: [RegExp, (...args: string[]) => string][] = [
      [/^(.+) adjustment$/, (p) => `${BN[p] ?? p} সমন্বয়`],
      [/^in (\d+)h (\d+)m$/, (h, m) => `${h} ঘণ্টা ${m} মিনিট পরে`],
      [
        /^Turn (right|left) (\d+)°$/,
        (d, n) => `${d === "right" ? "ডানে" : "বামে"} ${n}° ঘুরুন`,
      ],
      [
        /^Estimated heading (\d+)°(.*)$/,
        (n, rest) =>
          `আনুমানিক দিক ${n}°${rest.replace("Sensor accuracy unavailable", "সেন্সরের নির্ভুলতা জানা নেই").replace("Accuracy", "নির্ভুলতা")}`,
      ],
      [
        /^Qibla ([\d.]+)° from true north · (.+)$/,
        (n, z) => `ভৌগোলিক উত্তর থেকে কিবলা ${n}° · ${z}`,
      ],
      [/^Listen to ayah (.+)$/, (ref) => `${ref} আয়াত শুনুন`],
      [
        /^(Save|Unsave) verse (.+)$/,
        (action, ref) =>
          `${ref} আয়াত ${action === "Save" ? "সংরক্ষণ করুন" : "সংরক্ষণ থেকে সরান"}`,
      ],
      [/^Read (\d+:\d+)$/, (ref) => `${ref} পড়ুন`],
      [/^Read Qur’an (\d+:\d+)$/, (ref) => `কুরআন ${ref} পড়ুন`],
      [
        /^(Record|Undo) (Fajr|Dhuhr|Asr|Maghrib|Isha)( record)?$/,
        (action, p) =>
          `${BN[p]} ${action === "Record" ? "নথিভুক্ত করুন" : "ফেরত নিন"}`,
      ],
      [/^Calculated · (.+)$/, (method) => `গণনা করা · ${BN[method] ?? method}`],
      [/^User timetable · (.+)$/, (source) => `আপনার সময়সূচি · ${source}`],
      [/^(\d+) passages shown$/, (n) => `${n}টি অংশ দেখানো হচ্ছে`],
      [
        /^(\d+) offline results\. Choose a place, check its timezone, then save preferences\.$/,
        (n) =>
          `${n}টি অফলাইন ফল। স্থান ও সময় অঞ্চল যাচাই করে পছন্দ সংরক্ষণ করুন।`,
      ],
      [
        /^(\d+) online results\. These are approximate area centres\. Check the place and timezone, then save\.$/,
        (n) =>
          `${n}টি অনলাইন ফল। এগুলো এলাকার আনুমানিক কেন্দ্র। স্থান ও সময় অঞ্চল যাচাই করে সংরক্ষণ করুন।`,
      ],
      [/^Your reading place: (.+)$/, (ref) => `আপনার পড়ার স্থান: ${ref}`],
      [/^Continue reading · (.+)$/, (ref) => `আবার পড়ুন · ${ref}`],
      [
        /^Reading place saved at (.+)\.$/,
        (ref) => `${ref}-এ পড়ার স্থান সংরক্ষিত হয়েছে।`,
      ],
      [/^Ayah (.+) · (.+)$/, (ref, total) => `আয়াত ${ref} · ${total}`],
      [/^(.+) · Ayah (.+)$/, (name, ref) => `${name} · আয়াত ${ref}`],
      [/^(\d+) of (\d+)$/, (a, b) => `${a} / ${b}`],
      [/^Recorded in (.+)$/, (zone) => `${zone}-এ নথিভুক্ত`],
      [
        /^(\d+) prayers? recorded (for this date|in this month)\. Your record, at your pace\.$/,
        (n, kind) =>
          `${kind === "for this date" ? "এই তারিখে" : "এই মাসে"} ${n}টি সালাত নথিভুক্ত। নিজের গতিতে হিসাব রাখুন।`,
      ],
      [
        /^This timetable will use (.+)\. Save your location in Location settings first if needed\.$/,
        (place) =>
          `এই সময়সূচির অবস্থান: ${place}। প্রয়োজন হলে আগে অবস্থানের সেটিংসে গিয়ে সংরক্ষণ করুন।`,
      ],
      [
        /^Reported accuracy ±(\d+) m\. Check the timezone near borders\. Your saved place stays selected until you confirm\.$/,
        (n) =>
          `জানানো নির্ভুলতা ±${n} মিটার। সীমান্তের কাছে সময় অঞ্চল যাচাই করুন। নিশ্চিত না করা পর্যন্ত সংরক্ষিত অবস্থান ব্যবহার হবে।`,
      ],
      [/^(\d+) minutes before$/, (n) => `${n} মিনিট আগে`],
      [/^Reset unreadable (.+)$/, (name) => `অপাঠ্য ${name} মুছুন`],
      [
        /^Reviewed (\d+) saved categories from (.+)\. Download your current backup before restoring\.$/,
        (n, at) =>
          `${at}-এর ${n}টি সংরক্ষিত বিভাগ যাচাই হয়েছে। ফিরিয়ে আনার আগে বর্তমান ব্যাকআপ নামান।`,
      ],
      [
        /^The entry (.+) cannot be safely restored\. The downloaded backup retains its original bytes\.$/,
        () =>
          "ব্যাকআপের একটি অংশ নিরাপদে ফিরিয়ে আনা যায় না। নামানো ব্যাকআপে মূল তথ্য অপরিবর্তিত আছে।",
      ],
      [
        /^· (\d+) days\. (.+)$/,
        (n, detail) => `· ${n} দিন। ${translateText(detail)}`,
      ],
      ...EXTRA,
    ];
    for (const [pattern, render] of patterns) {
      const match = pattern.exec(key);
      if (match) {
        value = render(...match.slice(1));
        break;
      }
    }
  }
  if (!value) {
    const pieces = key.split(/(?<=[.!?])\s+/);
    if (pieces.length > 1) {
      const translated = pieces.map((piece) => translateText(piece));
      if (translated.some((piece, i) => piece !== pieces[i]))
        value = translated.join(" ");
    }
  }
  if (!value) return input;
  const start = input.slice(0, input.length - input.trimStart().length),
    end = input.slice(input.trimEnd().length);
  return start + value + end;
}
export function mountLocalization(): () => void {
  const texts = new WeakMap<Text, { source: string; last: string }>(),
    attributes = new WeakMap<
      Element,
      Map<string, { source: string; last: string }>
    >();
  let queued = false;
  let asked = false;
  /** The longer lines follow once, however the app came to be in Bangla. */
  function more() {
    asked = true;
    void import("./bangla-more.ts")
      .then(({ MORE, MORE_PATTERNS }) => {
        Object.assign(BN, MORE);
        if (!EXTRA.length) EXTRA.push(...MORE_PATTERNS);
        paint();
      })
      .catch(() => {
        /* The page stays usable; these longer lines remain in English. */
      });
  }
  function paint() {
    queued = false;
    if (getLanguage() === "bn" && !asked) more();
    document.documentElement.lang = getLanguage();
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const t = node as Text,
        p = t.parentElement;
      if (
        !p ||
        p.closest(
          'script,style,textarea,[lang="ar"],[lang="bn"]:not(html),[data-no-translate]',
        )
      )
        continue;
      const old = texts.get(t),
        source = old && t.data === old.last ? old.source : t.data;
      const result = translateText(source);
      texts.set(t, { source, last: result });
      if (result !== t.data) {
        if (p instanceof HTMLOptionElement && !p.hasAttribute("value"))
          p.value = source.trim();
        t.data = result;
      }
    }
    for (const el of document.body.querySelectorAll(
      "[aria-label],[title],[placeholder]",
    )) {
      if (el.closest('[data-no-translate],[lang="ar"]')) continue;
      let map = attributes.get(el);
      if (!map) {
        map = new Map();
        attributes.set(el, map);
      }
      for (const key of ["aria-label", "title", "placeholder"]) {
        const text = el.getAttribute(key);
        if (text === null) continue;
        const old = map.get(key),
          source = old && text === old.last ? old.source : text,
          result = translateText(source);
        map.set(key, { source, last: result });
        if (text !== result) el.setAttribute(key, result);
      }
    }
  }
  const observer = new MutationObserver(() => {
    if (!queued) {
      queued = true;
      queueMicrotask(paint);
    }
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-label", "title", "placeholder"],
  });
  paint();
  return () => observer.disconnect();
}
