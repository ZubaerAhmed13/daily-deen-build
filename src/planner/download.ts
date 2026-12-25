import { keepFile, native } from "../native/bridge.ts";

export function downloadFile(content: string, name: string, type: string) {
  const file = new Blob([content], { type });
  if (native) {
    void keepFile(file, name);
    return;
  }
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
