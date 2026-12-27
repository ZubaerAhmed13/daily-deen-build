// Runs the Android app on a test phone the way its owner would, and keeps a
// picture of every step. Started by .github/workflows/android.yml.
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { _android } from "playwright";

const APP = "com.dailydeen.companion";
const SITE = "http://127.0.0.1:4174/";
const out = process.argv[2] ?? "android-report";
mkdirSync(out, { recursive: true });
const adb = (...args) =>
  execFileSync("adb", args, {
    encoding: "utf8",
    maxBuffer: 64e6,
    timeout: 90e3,
  });
const shell = (command) => adb("shell", command);
const quietly = (work) => {
  try {
    return work();
  } catch (error) {
    return String(error);
  }
};
let page;
const server = spawn("node", ["tests/serve-production.mjs"], {
  stdio: "ignore",
});
process.on("exit", () => server.kill());
const report = [];
let failures = 0;
const check = (name, ok, detail = "") => {
  if (!ok) failures++;
  report.push(`${ok ? "ok  " : "FAIL"} ${name}${detail ? " – " + detail : ""}`);
  console.log(report.at(-1));
  writeFileSync(`${out}/report.txt`, report.join("\n") + "\n");
};
/** Nothing may hang for ever: what was learned until then is kept. */
setTimeout(
  () => {
    check("finished in time", false);
    writeFileSync(
      `${out}/logcat.txt`,
      quietly(() => adb("logcat", "-d", "-t", "4000")),
    );
    process.exit(1);
  },
  18 * 60 * 1000,
).unref();
process.on("uncaughtException", async (error) => {
  check("every step works", false, error.stack);
  quietly(() => picture("where-it-stopped"));
  writeFileSync(
    `${out}/logcat.txt`,
    quietly(() => adb("logcat", "-d", "-t", "4000")),
  );
  const html = await Promise.race([
    page?.evaluate(() => location.href + "\n" + document.body.innerHTML),
    wait(5000),
  ]).catch(String);
  writeFileSync(`${out}/page.txt`, String(html));
  process.exit(1);
});
/** One part that fails does not keep the others from being tried. */
async function part(name, work) {
  try {
    await work();
  } catch (error) {
    check(name, false, error.message);
    quietly(() => picture("trouble"));
    start();
    await wait(2000);
  }
}
let count = 0;
const picture = (name) =>
  writeFileSync(
    `${out}/${String(++count).padStart(2, "0")}-${name}.png`,
    execFileSync("adb", ["exec-out", "screencap", "-p"], {
      maxBuffer: 64e6,
      timeout: 60e3,
    }),
  );
/** Presses something the phone itself shows, found by its words. */
async function press(words, tries = 6) {
  for (let i = 0; i < tries; i++) {
    quietly(() => shell("uiautomator dump /sdcard/ui.xml"));
    const xml = quietly(() => shell("cat /sdcard/ui.xml"));
    const node = [...xml.matchAll(/<node [^>]*>/g)]
      .map(([text]) => text)
      .find((text) =>
        words.test(
          (/ text="([^"]*)"/.exec(text)?.[1] ?? "") +
            "|" +
            (/ content-desc="([^"]*)"/.exec(text)?.[1] ?? ""),
        ),
      );
    const at = node && /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(node);
    if (at) {
      const [x1, y1, x2, y2] = at.slice(1).map(Number);
      shell(`input tap ${(x1 + x2) >> 1} ${(y1 + y2) >> 1}`);
      await wait(1500);
      return true;
    }
    await wait(1000);
  }
  return false;
}
const until = async (work, seconds = 20) => {
  for (let i = 0; i < seconds * 2; i++) {
    const answer = await work();
    if (answer) return answer;
    await wait(500);
  }
  return false;
};
const start = (extra = "") =>
  shell(`am start -W -n ${APP}/.MainActivity --es address ${SITE} ${extra}`);
const running = (service) =>
  quietly(() => shell(`dumpsys activity services ${APP}`)).includes(service);
const notices = () => quietly(() => shell("dumpsys notification --noredact"));
const home = () => shell("input keyevent KEYCODE_HOME");

quietly(() => adb("root"));
await wait(3000);
adb("wait-for-device");
shell("settings put global window_animation_scale 0");
shell("settings put global transition_animation_scale 0");
adb("install", "-r", process.env.DEBUG_APK);

// A first start without internet explains itself.
start();
await wait(6000);
picture("first-start-offline");
quietly(() => shell("uiautomator dump /sdcard/ui.xml"));
check(
  "a first start without internet explains itself",
  quietly(() => shell("cat /sdcard/ui.xml")).includes("No internet yet"),
);
adb("reverse", "tcp:4174", "tcp:4174");
await wait(2000);
check("Try again is there", await press(/^Try again/i));
let bare = false;
for (let i = 0; i < 6; i++) {
  if (i === 1) picture("after-try-again");
  quietly(() => shell("uiautomator dump /sdcard/ui.xml"));
  bare ||= quietly(() => shell("cat /sdcard/ui.xml")).includes(
    "Webpage not available",
  );
  await wait(1000);
}
check("Android's own error page never shows", !bare);
picture("first-page");

const [device] = await _android.devices();
async function connect() {
  // After a restart the old page is still listed for a moment.
  for (let i = 0; ; i++)
    try {
      const view = await device.webView({ pkg: APP }, { timeout: 60000 });
      page = await view.page();
      await page.evaluate(() => 1);
      break;
    } catch (error) {
      if (i === 5) throw error;
      await wait(3000);
    }
  page.on("pageerror", (error) =>
    check("no error in the page", false, error.message),
  );
}
await connect();
await page.evaluate(() => {
  localStorage.setItem(
    "islamic-companion.settings.v1",
    JSON.stringify({
      location: {
        name: "Worms, Germany",
        latitude: 49.632,
        longitude: 8.359,
        timeZone: "Europe/Berlin",
      },
      method: "MWL",
      asr: "standard",
      highLatitude: "seventh",
      mode: "calculated",
      adjustments: {
        fajr: 0,
        sunrise: 0,
        dhuhr: 0,
        asr: 0,
        maghrib: 0,
        isha: 0,
      },
    }),
  );
  localStorage.setItem("islamic-companion.appearance.v1", "aegean");
});
await page.reload();
await page.waitForSelector(".adhan-invite", { timeout: 30000 });
await wait(2500);
picture("home");
check(
  "the page has the phone's helpers",
  await page.evaluate(
    () =>
      "DeenNative" in window &&
      typeof navigator.share === "function" &&
      "mediaSession" in navigator,
  ),
);

await page.click(".adhan-invite [data-yes]");
await wait(3000);
picture("asked-for-notifications");
check("the phone asks once", await press(/^Allow\|/));
await page.waitForSelector("#adhan-0");
check(
  "the adhan is saved on the phone",
  await until(
    () =>
      quietly(() => shell(`run-as ${APP} ls files`)).includes("adhan-a1.mp3"),
    40,
  ),
);
await wait(1500);
picture("adhan-settings");
const plan = JSON.parse(shell(`run-as ${APP} cat files/plan.json`));
check("a year of prayer times", plan.days.length > 365 && plan.on === true);
check(
  "alarms are set",
  shell("dumpsys alarm").includes(`${APP}/.PrayerReceiver`) ||
    shell("dumpsys alarm").includes(`${APP}.PRAYER`),
);

// The test button, with the phone put away.
await page.click("#adhan-test");
home();
check(
  "the test adhan plays behind the Home Screen",
  await until(() => running("AdhanService"), 25),
);
await wait(1500);
picture("test-adhan");
shell("cmd statusbar expand-notifications");
await wait(1500);
picture("test-adhan-notification");
check("its notification has a Stop button", await press(/^Stop/i));
await wait(1500);
check("Stop ends it", !running("AdhanService"));
shell("cmd statusbar collapse");

// Widgets.
for (const kind of ["next", "today"]) {
  start();
  await wait(1500);
  await page.evaluate(
    (name) => window.DeenNative.call("widget", JSON.stringify({ kind: name })),
    kind,
  );
  await wait(2500);
  if (kind === "next") picture("add-widget");
  const added = await press(/^add (to home screen|automatically)|^add$/i);
  check(`the ${kind} widget can be added`, added);
}
home();
await wait(1500);
shell("input swipe 900 1000 100 1000 200");
await wait(2000);
picture("widgets");
check(
  "widgets are drawn",
  ["NextPrayerWidget", "TodayWidget"].every((name) =>
    shell("dumpsys appwidget").includes(name),
  ),
);

const named = plan.days
  .slice(0, 3)
  .flatMap(({ d, e }) => [...(d ?? []), ...(e ?? [])]);
// The countdown never rests, so reading the Home Screen can need a few tries.
let onHome = "";
for (let i = 0; i < 3 && !onHome.includes("Isha"); i++) {
  quietly(() => shell("rm -f /sdcard/ui.xml"));
  quietly(() => shell("uiautomator dump /sdcard/ui.xml"));
  onHome = quietly(() => shell("cat /sdcard/ui.xml")) ?? "";
}
if (onHome.includes("Isha"))
  check(
    `the widget names the special days (${[...new Set(named)].join(", ") || "none now"})`,
    !named.length || named.some((line) => onHome.includes(line)),
  );
else report.push("     the Home Screen could not be read; see 10-widgets.png");

// A real prayer, with the app closed.
const soon = () => {
  const now = Number(shell("date +%s").trim()) * 1000;
  for (const { at } of plan.days)
    for (let i = 0; i < 5; i++)
      if (at[i] > now + 60000) return { at: at[i], name: plan.names[i] };
};
const next = soon();
quietly(() => shell("settings put global auto_time 0"));
shell("input keyevent KEYCODE_HOME");
await wait(1000);
quietly(() => shell(`am kill ${APP}`));
await wait(1500);
const closed =
  quietly(() => shell(`pidof ${APP}`)).trim() === "" ||
  !/^\d+$/.test(quietly(() => shell(`pidof ${APP}`)).trim());
check("the app is closed before the prayer", closed);
shell(`date @${Math.floor(next.at / 1000) - 12}`);
quietly(() =>
  shell(`am broadcast -a android.intent.action.TIME_SET -p ${APP}`),
);
check(
  `the adhan for ${next.name} plays although the app was closed`,
  await until(() => running("AdhanService"), 40),
);
await wait(1500);
check(
  "the notification names the prayer",
  notices().includes(`Time for ${next.name}`),
);
shell("cmd statusbar expand-notifications");
await wait(1500);
picture("prayer-notification");
await press(/^Stop/i);
shell("cmd statusbar collapse");
home();
await wait(1500);
shell("input swipe 900 1000 100 1000 200");
await wait(2000);
picture("widgets-after-prayer");
check("the next alarm is set", shell("dumpsys alarm").includes(APP));

// Recitation behind other apps.
start();
await wait(6000);
picture("opened-again");
console.log("connecting again");
await connect();
console.log("connected", page.url());
await page.waitForSelector("#adhan-on", { timeout: 40000 });
check(
  "it opens where it was left",
  page.url().endsWith("#settings/reminders"),
  page.url(),
);
picture("opened-again-ready");
await part("recitation", async () => {
  await page.evaluate(() => (location.hash = "quran/112/1"));
  await wait(5000);
  const listen = page
    .locator(".surah-banner :is([data-listen-surah], [data-listen-from])")
    .first();
  await listen.click();
  const playing = () =>
    page.evaluate(
      () =>
        [...document.querySelectorAll("audio")]
          .filter((audio) => !audio.paused)
          .map((audio) => audio.currentTime)[0],
    );
  check("recitation starts", await until(playing, 30));
  home();
  await wait(3000);
  check("recitation is kept going by the phone", running("ListeningService"));
  shell("cmd statusbar expand-notifications");
  await wait(1500);
  picture("listening");
  shell("cmd statusbar collapse");
  const first = await playing();
  await wait(3000);
  check("it goes on behind the Home Screen", (await playing()) !== first);
  start();
  await wait(2000);
});

await part("the halal check", async () => {
  shell(`pm revoke ${APP} android.permission.CAMERA`);
  const camera = () =>
    /android.permission.CAMERA: granted=true/.test(
      shell(`dumpsys package ${APP}`),
    );
  await page.evaluate(() => (location.hash = "halal"));
  await page.waitForSelector("#halal-scan");
  await wait(1500);
  picture("halal-check");
  check("the camera is not asked for on opening", !camera());
  await page.click("#halal-scan");
  await wait(2500);
  picture("camera-question");
  check(
    "Scan asks for it",
    await press(/^(While using the app|Only this time)\|/i),
  );
  await page.waitForSelector(".halal-camera video", { timeout: 20000 });
  await wait(3000);
  picture("camera");
  check(
    "the camera shows a picture",
    await page.evaluate(
      () => document.querySelector(".halal-camera video").videoWidth > 0,
    ),
  );
  report.push(
    "     reader: " +
      (await page.evaluate(
        async () =>
          "BarcodeDetector" in window &&
          (await BarcodeDetector.getSupportedFormats()).join(" "),
      )),
  );
  shell("input keyevent KEYCODE_BACK");
  await wait(1500);
  check(
    "Back closes the camera and stays",
    await page.evaluate(
      () =>
        !document.querySelector(".halal-camera") && location.hash === "#halal",
    ),
  );
  // The words on a packet, read by the phone itself from a drawn picture.
  await page.evaluate(() => {
    navigator.mediaDevices.getUserMedia = async () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      const context = canvas.getContext("2d");
      const draw = () => {
        context.fillStyle = "#f4f1ea";
        context.fillRect(0, 0, 1080, 1920);
        context.fillStyle = "#222";
        context.font = "36px sans-serif";
        [
          "Zutaten: Glukosesirup, Zucker, Schweine-",
          "gelatine, Wasser, Aroma, Farbstoff:",
          "echtes Karmin, Salz, Citronensäure.",
        ].forEach((line, i) => context.fillText(line, 130, 640 + i * 54));
      };
      draw();
      setInterval(draw, 200);
      return canvas.captureStream(10);
    };
  });
  const said = [];
  const hear = (message) => said.push(message.text().slice(0, 200));
  page.on("console", hear);
  await page.click("#halal-photo");
  await wait(1500);
  picture("photo-camera");
  await page.click("[data-shutter]");
  await page.waitForSelector(".halal-sheet:not([hidden])", { timeout: 180000 });
  await wait(600);
  picture("photo-read");
  const seen = (await page.textContent(".halal-sheet"))
    .replace(/\s+/g, " ")
    .trim();
  page.off("console", hear);
  check(
    `the ingredients are read from a photo${said.length ? ` – ${said.join(" | ")}` : ""}`,
    /Schweinegelatine/.test(seen),
  );
  if (!/Schweinegelatine/.test(seen)) report.push(`     ${seen}`);
  await page.click("[data-close]");
  await wait(1200);
  // A few real products, looked up the way an owner would.
  for (const code of [
    "4001686301265",
    "3017620422003",
    "5449000000996",
    "4008400402222",
    "4000417025005",
    "8000500310427",
    "4311501490105",
  ]) {
    await page.evaluate((ean) => (location.hash = `halal/${ean}`), code);
    await wait(1000);
    await page
      .waitForSelector(".halal-result:not(.is-loading)", { timeout: 20000 })
      .catch(() => {});
    report.push(
      `     ${code}: ` +
        (await page.evaluate(() =>
          document
            .querySelector("#halal-answer")
            ?.textContent.replace(/\s+/g, " "),
        )),
    );
    if (code === "4001686301265") {
      check(
        "its photo appears",
        await page
          .waitForSelector(".halal-photo img.is-whole", { timeout: 20000 })
          .then(() => true)
          .catch(() => false),
      );
      await wait(600);
      picture("real-product");
    }
    await wait(4000);
  }
  check(
    "real products are found",
    report.some(
      (line) =>
        /300\d+: .*Ingredients/.test(line) ||
        /301\d+: .*Ingredients/.test(line),
    ),
  );
});

await part("sharing", async () => {
  await page.evaluate(() =>
    document.querySelectorAll("audio").forEach((audio) => audio.pause()),
  );
  // The clock follows the phone, also when it is changed later.
  for (const [setting, shape] of [
    ["12", /[AP]M/],
    ["24", /^\d\d:\d\d$/],
  ]) {
    shell(`settings put system time_12_24 ${setting}`);
    home();
    await wait(1500);
    start();
    await wait(2500);
    await page.evaluate(() => (location.hash = "today"));
    await wait(1500);
    const text = await page.textContent(".prayer-row time");
    check(
      `the times follow the phone's ${setting}-hour clock`,
      shape.test(text.trim()),
      text,
    );
    picture(`clock-${setting}`);
  }
  await page.evaluate(() => (location.hash = "settings/share"));
  await page.locator("[data-app-share]").first().click();
  await wait(3000);
  picture("share");
  check(
    "the share sheet opens",
    !shell("dumpsys activity activities | grep -m1 topResumed").includes(
      "MainActivity",
    ),
  );
  shell("input keyevent KEYCODE_BACK");
  await wait(1500);
  await page.evaluate(() => (location.hash = "settings/data"));
  await page.click("#backup-save");
  await wait(3000);
  picture("share-file");
  shell("input keyevent KEYCODE_BACK");
  await wait(1500);
});
await part("printing", async () => {
  await page.evaluate(() => window.print());
  await wait(5000);
  picture("print");
  shell("input keyevent KEYCODE_BACK");
  await wait(2000);
});
await part("Back", async () => {
  await page.evaluate(() => navigator.clipboard.writeText("Copied by the app"));
  check(
    "the Arabic voice was looked for",
    true,
    await page.evaluate(() => JSON.stringify(speechSynthesis.getVoices())),
  );
  await page.evaluate(() => (location.hash = "today"));
  await wait(1000);
  await page.evaluate(() => (location.hash = "duas"));
  await wait(1500);
  shell("input keyevent KEYCODE_BACK");
  await wait(1500);
  check(
    "Back returns to the page before",
    (await page.evaluate(() => location.hash)) === "#today",
  );
});
await part("offline use", async () => {
  await until(
    () =>
      page.evaluate(async () => !!(await navigator.serviceWorker.ready).active),
    60,
  );
  await page.evaluate(() => (location.hash = "settings/offline"));
  check(
    "everything is kept for offline use",
    await until(
      () =>
        page.evaluate(() =>
          document
            .querySelector(".offline-state")
            ?.textContent.startsWith("Offline ready"),
        ),
      90,
    ),
  );
  picture("offline-use");
  await page.evaluate(() => (location.hash = "today"));
  await wait(1000);
  shell(`am force-stop ${APP}`);
  adb("reverse", "--remove-all");
  start();
  const began = Date.now();
  await connect();
  await page.waitForSelector(".prayer-card", { timeout: 60000 });
  check(
    "a later start works without internet",
    true,
    `${Math.round((Date.now() - began) / 1000)} s on this slow test phone`,
  );
  await wait(1500);
  picture("later-start-offline");
  shell("cmd uimode night yes");
  await wait(1500);
  picture("dark-phone");
});

// The app as it is given away, with the published pages.
await part("the finished app", async () => {
  shell("cmd uimode night no");
  adb("uninstall", APP);
  adb("install", process.env.RELEASE_APK);
  shell(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1`);
  await wait(25000);
  picture("finished-app");
  await press(/^Allow\|/, 1);
  home();
  await wait(1000);
  shell(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1`);
  await wait(3000);
  picture("finished-app-again");
  shell(`am force-stop ${APP}`);
  shell(`am start -n ${APP}/.MainActivity --es route settings/reminders`);
  await wait(20000);
  picture("finished-app-adhan");
  check(
    "the published pages know the app",
    await until(() => {
      quietly(() => shell("uiautomator dump /sdcard/ui.xml"));
      return quietly(() => shell("cat /sdcard/ui.xml")).includes(
        "Adhan at prayer time",
      );
    }, 10),
  );
  check("the finished app runs", /^\d+/.test(shell(`pidof ${APP}`)));
});

const log = adb("logcat", "-d");
writeFileSync(`${out}/logcat.txt`, log.split("\n").slice(-6000).join("\n"));
const crash =
  /FATAL EXCEPTION[\s\S]{0,40}[\s\S]*?com\.dailydeen[\s\S]{0,1500}/.exec(log);
check("no crash", !crash, crash?.[0].slice(0, 800));
writeFileSync(`${out}/report.txt`, report.join("\n") + "\n");
await device.close();
process.exit(failures ? 1 : 0);
