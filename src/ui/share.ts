import { L } from "../core/language.ts";

/** The phone's own share sheet, or the clipboard where there is none. */
export async function shareText(text: string): Promise<string> {
  try {
    if (navigator.share) {
      await navigator.share({ text });
      return "";
    }
    await navigator.clipboard.writeText(text);
    return L("Copied.", "কপি হয়েছে।");
  } catch (error) {
    return (error as Error).name === "AbortError"
      ? ""
      : L(
          "Could not share from this browser.",
          "এই ব্রাউজার থেকে শেয়ার করা যায়নি।",
        );
  }
}
export const appLink = (path: string) =>
  new URL("#" + path, new URL("./", document.baseURI)).href;
