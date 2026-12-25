/** Cuts after a full stop, colon or closing quote; long lines at a comma. */
export function lines(text: string): string[] {
  const pieces = text.match(/[^.:؛؟!\n]*(?:[.:؛؟!\n]+["»”)\]]*\s*|$)/g) ?? [];
  const result: string[] = [];
  for (const piece of pieces.filter(Boolean)) {
    const parts =
      piece.length > 130 ? (piece.match(/[^،]*(?:،\s*|$)/g) ?? []) : [piece];
    for (const part of parts.filter(Boolean)) {
      const last = result.at(-1);
      if (
        last !== undefined &&
        !last.endsWith("\n") &&
        (last.trim().length < 34 || part.trim().length < 12) &&
        last.length + part.length < 130
      )
        result[result.length - 1] += part;
      else result.push(part);
    }
  }
  if (result.join("") !== text) throw Error("Lines do not rebuild the text");
  return result;
}
