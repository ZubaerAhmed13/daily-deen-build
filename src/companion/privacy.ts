import { native } from "../native/bridge.ts";
import { L } from "../core/language.ts";
import { esc } from "../ui/shared.ts";
import { shareText } from "../ui/share.ts";
import { PROBLEMS_KEY, readProblems } from "./problems.ts";

export function mountPrivacy(host: HTMLElement, signal: AbortSignal): void {
  const row = (title: string, text: string) =>
    `<div><dt>${title}</dt><dd>${text}</dd></div>`;
  host.innerHTML = `
  <section class="card pv-card"><h2>${L("In short", "সংক্ষেপে")}</h2>
    <p>${L("No account, no ads, no tracking. What you save stays on this device, and you can delete it at any time.", "কোনো অ্যাকাউন্ট, বিজ্ঞাপন বা ট্র্যাকিং নেই। আপনি যা সংরক্ষণ করেন তা এই ডিভাইসেই থাকে এবং যেকোনো সময় মুছতে পারেন।")}</p></section>
  <section class="card pv-card"><h2>${L("Kept on this device", "এই ডিভাইসে থাকে")}</h2>
    <p>${L("Your city and prayer settings, prayer history, goals and make-up counts, saved verses, duas and hadiths, dhikr and adhkar counts, Zakat drafts, and texts or recordings you keep for offline use.", "আপনার শহর ও সালাতের সেটিংস, সালাতের হিসাব, লক্ষ্য ও কাযার হিসাব, সংরক্ষিত আয়াত, দোয়া ও হাদিস, যিকিরের গণনা, যাকাতের খসড়া এবং অফলাইনের জন্য রাখা লেখা বা রেকর্ডিং।")}</p>
    <p>${L("Your location is read only when you allow it, and used on the device to work out the city, prayer times and Qibla.", "আপনি অনুমতি দিলেই কেবল অবস্থান পড়া হয় এবং তা দিয়ে ডিভাইসেই শহর, সালাতের সময় ও কিবলা বের করা হয়।")}</p></section>
  <section class="card pv-card"><h2>${L("When something leaves your device", "কখন কিছু ডিভাইসের বাইরে যায়")}</h2>
    
    <dl>${[
      row(
        L("Opening the app", "অ্যাপ খোলা"),
        L(
          "The app’s files come from Vercel, which hosts it. Like any website host, it sees your internet address.",
          "অ্যাপের ফাইল আসে এর হোস্ট Vercel থেকে। যেকোনো ওয়েবসাইটের হোস্টের মতো এটি আপনার ইন্টারনেট ঠিকানা দেখে।",
        ),
      ),
      row(
        L("Searching for a place online", "অনলাইনে স্থান খোঁজা"),
        L(
          "The words you type go to Photon (komoot, OpenStreetMap data).",
          "আপনার লেখা শব্দগুলো Photon-এ (komoot, OpenStreetMap) যায়।",
        ),
      ),
      row(
        L("Checking for a new city", "নতুন শহর খোঁজা"),
        L(
          "If you allowed location, the app looks whether you are in a new city when you open it. To name the city, coordinates go to Photon (OpenStreetMap). Without internet your saved city stays, and an imported timetable keeps its place. You can turn this off in Settings, under Location.",
          "অবস্থানের অনুমতি দিলে অ্যাপ খোলার সময় দেখে আপনি নতুন শহরে আছেন কি না। শহরের নাম জানতে স্থানাঙ্ক Photon-এ (OpenStreetMap) যায়। ইন্টারনেট না থাকলে সংরক্ষিত শহরই থাকে, আর আমদানি করা সময়সূচির স্থান বদলায় না। সেটিংসের অবস্থান পাতায় এটি বন্ধ করা যায়।",
        ),
      ),
      row(
        L(
          "Following Saudi Arabia’s moon dates",
          "সৌদি আরবের চাঁদের তারিখ অনুসরণ",
        ),
        L(
          "The app asks AlAdhan for the announced month, twice a day at most. Nothing about you is sent.",
          "অ্যাপ দিনে সর্বোচ্চ দুবার AlAdhan থেকে ঘোষিত মাসের তারিখ জানে। আপনার কোনো তথ্য পাঠানো হয় না।",
        ),
      ),
      row(
        L("Asking for today’s gold price", "আজকের স্বর্ণের দাম আনা"),
        L(
          "Only when you tap the button in Zakat: gold-api.com and open.er-api.com send the price. Your amounts stay here.",
          "শুধু যাকাতে বোতাম চাপলে: gold-api.com ও open.er-api.com দাম পাঠায়। আপনার হিসাব এখানেই থাকে।",
        ),
      ),
      row(
        L("Checking a product", "কোনো পণ্য যাচাই"),
        L(
          "The number of the barcode goes to Open Food Facts and, if the product is missing there, through our server to the food lists of the United States or South Korea. Camera pictures are read on your phone and not kept. The recent list and the ingredients you photographed stay on this device.",
          "শুধু বারকোডের নম্বর Open Food Facts-এ যায়; সেখানে না থাকলে আমাদের সার্ভার হয়ে যুক্তরাষ্ট্র বা দক্ষিণ কোরিয়ার খাদ্য তালিকায় খোঁজা হয়। ক্যামেরার ছবি আপনার ফোনেই পড়া হয়, সংরক্ষণ হয় না। সাম্প্রতিক তালিকা ও আপনার তোলা উপাদানের লেখা এই ডিভাইসেই থাকে।",
        ),
      ),
      row(
        L("Listening to recitation or Adhan", "তিলাওয়াত বা আযান শোনা"),
        L(
          "Qur’an audio comes from Al Quran Cloud / Islamic Network, MP3Quran, EveryAyah or AlAdhan.",
          "কুরআনের অডিও আসে Al Quran Cloud / Islamic Network, MP3Quran, EveryAyah বা AlAdhan থেকে।",
        ),
      ),
      ...(native
        ? [
            row(
              L("Google backup of this phone", "এই ফোনের গুগল ব্যাকআপ"),
              L(
                "If backup is on in your phone’s settings, Android keeps a copy of your saved data in your own Google account. Prayer times and adhan alarms stay on this phone.",
                "ফোনের সেটিংসে ব্যাকআপ চালু থাকলে অ্যান্ড্রয়েড আপনার তথ্যের কপি আপনার নিজের গুগল অ্যাকাউন্টে রাখে। সালাতের সময় ও আযানের অ্যালার্ম এই ফোনেই থাকে।",
              ),
            ),
          ]
        : [
            row(
              L(
                "Prayer notifications, if you turn them on",
                "সালাতের নোটিফিকেশন, চালু করলে",
              ),
              L(
                "A push address for this device, the chosen prayer times, your language and time zone are kept on Supabase to send them. This device renews them by itself, 30 days at a time, until you turn them off. Your city and coordinates are not sent.",
                "পাঠানোর জন্য এই ডিভাইসের পুশ ঠিকানা, বাছাই করা সালাতের সময়, ভাষা ও টাইম জোন Supabase-এ থাকে। বন্ধ না করা পর্যন্ত ডিভাইসটি নিজে থেকেই প্রতিবার ৩০ দিনের সময় নবায়ন করে। শহর বা স্থানাঙ্ক পাঠানো হয় না।",
              ),
            ),
          ]),
      row(
        L("Opening an outside link", "বাইরের লিংক খোলা"),
        L(
          "Sites such as Quran.com or HadeethEnc.com have their own policies.",
          "Quran.com বা HadeethEnc.com-এর মতো সাইটের নিজস্ব নীতি আছে।",
        ),
      ),
    ].join("")}</dl></section>
  <section class="card pv-card"><h2>${L("Delete your data", "তথ্য মুছুন")}</h2>
    <p>${L("Clear this site’s data in your browser settings, or uninstall the app, to remove everything. Turn prayer notifications off first.", "সব মুছতে ব্রাউজারের সেটিংসে এই সাইটের তথ্য মুছুন বা অ্যাপ আনইনস্টল করুন; আগে সালাতের নোটিফিকেশন বন্ধ করুন।")}</p></section>
  <section class="card pv-card" id="problem-card"></section>
  <p class="small gl-foot">${L("Last changed 25 December 2026.", "সর্বশেষ পরিবর্তন ২৫ ডিসেম্বর ২০২৬।")}</p>`;
  const card = host.querySelector<HTMLElement>("#problem-card")!;
  const paint = () => {
    const problems = readProblems(localStorage);
    card.innerHTML = `<h2>${L("Problem details", "সমস্যার বিবরণ")}</h2>
    <p>${problems.length ? L("If something broke, these notes help to fix it. They stay on this device unless you share them.", "কিছু নষ্ট হলে এই নোটগুলো ঠিক করতে সাহায্য করে। আপনি শেয়ার না করলে এগুলো ডিভাইসেই থাকে।") : L("No problems noted on this device.", "এই ডিভাইসে কোনো সমস্যা লেখা হয়নি।")}</p>
    ${
      problems.length
        ? `<ul class="pv-problems" data-no-translate>${problems.map((item) => `<li><small>${esc(item.at.replace("T", " "))} · ${esc(item.page)}</small>${esc(item.message)}</li>`).join("")}</ul>
    <div class="ad-actions"><button type="button" class="button secondary" data-problem="share">${L("Share details", "বিবরণ শেয়ার")}</button><button type="button" class="text-button" data-problem="clear">${L("Clear", "মুছুন")}</button></div>`
        : ""
    }<p class="small" role="status"></p>`;
  };
  card.addEventListener(
    "click",
    async (event) => {
      const action = (event.target as HTMLElement).dataset.problem;
      if (action === "clear") {
        localStorage.removeItem(PROBLEMS_KEY);
        paint();
      } else if (action === "share") {
        const message = await shareText(
          `Daily Deen\n${navigator.userAgent}\n${readProblems(localStorage)
            .map((item) => `${item.at} ${item.page}: ${item.message}`)
            .join("\n")}`,
        );
        if (!signal.aborted)
          card.querySelector("[role=status]")!.textContent = message;
      }
    },
    { signal },
  );
  paint();
}
