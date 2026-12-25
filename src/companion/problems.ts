/** A short on-device note of what went wrong. Nothing is ever sent. */
export const PROBLEMS_KEY = "islamic-companion.problems.v1";
export interface Problem {
  at: string;
  page: string;
  message: string;
}
export function readProblems(storage: Pick<Storage, "getItem">): Problem[] {
  try {
    const value: unknown = JSON.parse(storage.getItem(PROBLEMS_KEY) ?? "[]");
    return Array.isArray(value)
      ? value
          .filter(
            (item): item is Problem =>
              typeof item?.at === "string" &&
              typeof item.page === "string" &&
              typeof item.message === "string",
          )
          .slice(0, 10)
      : [];
  } catch {
    return [];
  }
}
export function noteProblem(
  storage: Pick<Storage, "getItem" | "setItem">,
  message: string,
  page: string,
  now = new Date(),
): void {
  // The page name only: a path could hold what someone was reading.
  const problem = {
    at: now.toISOString().slice(0, 16),
    page: page.split("/")[0].slice(0, 20) || "today",
    message: message.replace(/https?:\/\/\S+/g, "…").slice(0, 200),
  };
  const known = readProblems(storage).filter(
    (item) => item.message !== problem.message || item.page !== problem.page,
  );
  try {
    storage.setItem(
      PROBLEMS_KEY,
      JSON.stringify([problem, ...known].slice(0, 10)),
    );
  } catch {
    /* Without storage there is nowhere to keep it. */
  }
}
export function watchProblems(): void {
  const page = () => location.hash.slice(1);
  addEventListener("error", (event) => {
    if (event.message) noteProblem(localStorage, event.message, page());
  });
  addEventListener("unhandledrejection", (event) => {
    const reason = event.reason as Error | undefined;
    if (reason?.name !== "AbortError")
      noteProblem(localStorage, String(reason?.message ?? reason), page());
  });
}
