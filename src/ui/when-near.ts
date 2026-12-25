/** Run optional work once an enabled card approaches the viewport. */
export function whenNear(
  elements: HTMLElement[],
  signal: AbortSignal,
  run: () => void,
  Observer:
    | typeof IntersectionObserver
    | null = globalThis.IntersectionObserver ?? null,
): () => void {
  let started = false;
  const start = () => {
    if (started || signal.aborted) return;
    started = true;
    observer?.disconnect();
    run();
  };
  const observer = Observer
    ? new Observer(
        (entries) => {
          if (
            entries.some(
              (entry) =>
                entry.isIntersecting &&
                elements.includes(entry.target as HTMLElement) &&
                !(entry.target as HTMLElement).hidden,
            )
          )
            start();
        },
        { rootMargin: "80px" },
      )
    : null;
  const refresh = () => {
    if (started || signal.aborted) return;
    for (const element of elements) {
      if (element.hidden) observer?.unobserve(element);
      else if (observer) observer.observe(element);
      else {
        start();
        break;
      }
    }
  };
  signal.addEventListener("abort", () => observer?.disconnect(), {
    once: true,
  });
  refresh();
  return refresh;
}
