import { L } from "../core/language.ts";
export function studyIntro(): string {
  return `<section class="study-intro card" id="study-intro" aria-label="${L("Qur’an practice", "কুরআন অনুশীলন")}">
    <div class="section-head"><div>
    <h3>${L("Memorisation practice", "মুখস্থ অনুশীলন")}</h3>
    </div>
    <button type="button" class="button secondary" id="study-toggle" aria-pressed="false">${L("Start memory practice", "মুখস্থ অনুশীলন শুরু")}</button></div>
    <p class="small" id="study-count" role="status"></p>
    
    <p class="small" id="study-warning" role="status"></p>
  </section>`;
}
export function studyActions(ref: string): string {
  return `<div class="study-verse-controls">
    <button type="button" class="text-button study-reveal" data-study-reveal="${ref}" aria-pressed="false" hidden>${L("Reveal verse", "আয়াত দেখুন")}</button>
    <button type="button" class="text-button study-mark" data-study-mark="${ref}" aria-pressed="false">${L("Mark practised", "অনুশীলন করেছি")}</button>
  </div>`;
}
