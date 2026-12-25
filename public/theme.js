// Applies the saved theme before first paint, so dark themes never flash white.
// The app (src/ui/appearance.ts) stays in charge of choosing and saving it.
try {
  var page = document.documentElement;
  var id = localStorage.getItem("islamic-companion.appearance.v1");
  if (!/^(porcelain|dune|aegean|plum|midnight)$/.test(id)) id = "jade";
  var dark = id === "plum" || id === "midnight";
  if (
    !dark &&
    localStorage.getItem("islamic-companion.appearance-auto.v1") === "on" &&
    matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    id = "midnight";
    dark = true;
  }
  page.dataset.companionTheme = id;
  page.dataset.companionTone = dark ? "dark" : "light";
} catch (error) {
  // Storage can be blocked; the default theme is used.
}
