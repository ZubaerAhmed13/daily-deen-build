import { COUNTRIES } from "../core/countries.ts";
import { placeBase } from "../core/travel-view.ts";
import type { Place } from "../core/places.ts";
import type { Location } from "../core/types.ts";
import type { SearchKind } from "../core/online-places.ts";
import { esc } from "./shared.ts";
import { L } from "../core/language.ts";
/** Short, with a digit, and no word long enough to be a town: 67547, SW1A 1AA. */
export const looksLikePostcode = (text: string): boolean => {
  const value = text.trim();
  return (
    /^[\p{L}\p{N}][\p{L}\p{N} -]{1,11}$/u.test(value) &&
    /\p{N}/u.test(value) &&
    !/\p{L}{4}/u.test(value)
  );
};
/** The country of the saved place, or else of the device's language. */
export function homeCountry(place: string, language = navigator.language) {
  const name = place.split(",").at(-1)!.trim();
  return (
    COUNTRIES.find((country) => country.name === name)?.code ??
    new Intl.Locale(language).maximize().region ??
    ""
  );
}
export function mountPlaceSearch(
  form: HTMLElement,
  select: (place: Location) => void,
  changed: () => void,
): () => void {
  const input = form.querySelector<HTMLInputElement>("#city-search")!,
    results = form.querySelector<HTMLElement>("#city-results")!,
    status = form.querySelector<HTMLElement>("#city-search-status")!,
    country = form.querySelector<HTMLSelectElement>("#place-country")!,
    countryRow = form.querySelector<HTMLElement>("#place-country-row")!,
    online = form.querySelector<HTMLButtonElement>("#search-online")!;
  let worker: Worker | undefined,
    id = 0,
    disposed = false,
    timer: ReturnType<typeof setTimeout> | undefined,
    request: AbortController | undefined,
    lastOnline = -Infinity;
  const listeners = new AbortController(),
    locked = () => !!input.closest("fieldset")?.disabled;
  country.value = homeCountry(
    form.querySelector<HTMLInputElement>("#location-name")?.value ?? "",
  );
  /** The country only matters, and only shows, for a postal code. */
  function searchKind(): SearchKind {
    const kind = looksLikePostcode(input.value) ? "postcode" : "city";
    countryRow.hidden = kind === "city";
    return kind;
  }
  function cancel() {
    clearTimeout(timer);
    request?.abort();
    request = undefined;
    online.disabled = false;
    id++;
    results.replaceChildren();
  }
  function paint(places: Location[], source: string) {
    results.innerHTML = places
      .map(
        (p, i) =>
          `<button class="place-result" type="button" data-place="${i}"><strong>${esc(p.name)}</strong><span>${esc(p.timeZone)} · ${esc(source)}</span><span>${p.latitude.toFixed(4)}°, ${p.longitude.toFixed(4)}°</span></button>`,
      )
      .join("");
    results
      .querySelectorAll<HTMLButtonElement>("[data-place]")
      .forEach((button) =>
        button.addEventListener("click", () => {
          if (disposed || locked()) return;
          const p = places[Number(button.dataset.place)];
          cancel();
          changed();
          select(p);
          status.textContent =
            "Location selected. Check the timezone and save preferences to apply it.";
        }),
      );
  }
  function offline() {
    cancel();
    changed();
    if (locked()) return;
    if (searchKind() === "postcode") {
      status.textContent = L(
        "Check the country, then tap Search.",
        "দেশ মিলিয়ে নিয়ে খুঁজুন বোতামে চাপুন।",
      );
      return;
    }
    if (input.value.trim().length < 2) {
      status.textContent =
        "Type at least two characters. You can include a country or region.";
      return;
    }
    status.textContent = "Searching the offline city list…";
    const token = id;
    timer = setTimeout(() => {
      try {
        if (!worker) {
          worker = new Worker(new URL("./place-worker.ts", import.meta.url), {
            type: "module",
          });
          worker.onmessage = (
            event: MessageEvent<{
              id: number;
              places?: Place[];
              error?: string;
            }>,
          ) => {
            if (disposed || event.data.id !== id || locked()) return;
            if (event.data.error) {
              status.textContent = event.data.error;
              return;
            }
            const places = event.data.places ?? [];
            status.textContent = places.length
              ? `${places.length} offline results. Choose a place, check its timezone, then save preferences.`
              : "No offline match. Tap Search online for more places, or enter coordinates.";
            paint(places, "Offline GeoNames");
          };
          worker.onerror = () => {
            if (disposed) return;
            worker?.terminate();
            worker = undefined;
            status.textContent =
              "Offline city search is unavailable here. Search online, use my location or enter coordinates.";
          };
        }
        worker.postMessage({
          id: token,
          query: input.value,
          base: placeBase(import.meta.env.BASE_URL, document.baseURI),
        });
      } catch {
        status.textContent =
          "Offline search is unavailable. Search online or enter coordinates.";
      }
    }, 200);
  }
  input.addEventListener("input", offline, { signal: listeners.signal });
  input.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Enter" && !event.isComposing) event.preventDefault();
    },
    { signal: listeners.signal },
  );
  country.addEventListener("change", offline, { signal: listeners.signal });
  online.addEventListener(
    "click",
    async () => {
      if (disposed || locked()) return;
      const search = searchKind();
      if (search === "postcode" && !country.value) {
        cancel();
        changed();
        status.textContent = L(
          "Choose a country for the postal code, then tap Search.",
          "পোস্টকোডের দেশ বেছে নিয়ে খুঁজুন বোতামে চাপুন।",
        );
        country.focus();
        return;
      }
      if (Date.now() - lastOnline < 2000) {
        status.textContent = "Please wait a moment between online searches.";
        return;
      }
      cancel();
      changed();
      lastOnline = Date.now();
      const token = id,
        controller = new AbortController();
      request = controller;
      online.disabled = true;
      status.textContent = "Searching Photon online…";
      try {
        const { lookupOnlinePlaces } = await import("../core/online-places.ts");
        if (disposed || controller.signal.aborted || token !== id || locked())
          return;
        const places = await lookupOnlinePlaces(
          input.value,
          search === "postcode" ? country.value : "",
          search,
          controller.signal,
        );
        if (disposed || controller.signal.aborted || token !== id || locked())
          return;
        paint(places, "Online Photon / OpenStreetMap");
        status.textContent = places.length
          ? `${places.length} online results. These are approximate area centres. Check the place and timezone, then save.`
          : "No matching area in this provider. Check the country or spelling, use a nearby city, device location or coordinates.";
      } catch (error) {
        if (disposed || controller.signal.aborted || token !== id || locked())
          return;
        status.textContent = `${error instanceof Error ? error.message : "Online search failed."} You can still search cities offline or enter coordinates.`;
      } finally {
        if (token === id) {
          online.disabled = false;
          request = undefined;
        }
      }
    },
    { signal: listeners.signal },
  );
  form.addEventListener(
    "input",
    (e) => {
      if (
        ["location-name", "latitude", "longitude", "timezone"].includes(
          (e.target as HTMLElement).id,
        )
      ) {
        cancel();
        status.textContent =
          "Location edited. Check the timezone and save preferences.";
      }
    },
    { signal: listeners.signal },
  );
  form.addEventListener(
    "change",
    (e) => {
      if ((e.target as HTMLElement).id === "mode") {
        cancel();
        status.textContent =
          "Location search cleared. Your selected source and form stay in use.";
      }
    },
    { signal: listeners.signal },
  );
  for (const selector of ["#detect-location", "#suggest-zone"])
    form
      .querySelector(selector)
      ?.addEventListener("click", cancel, { signal: listeners.signal });
  return () => {
    disposed = true;
    cancel();
    worker?.terminate();
    listeners.abort();
  };
}
