export interface OfflineProgress {
  type: "OFFLINE_PROGRESS";
  version: 1;
  release: string;
  phase: "checking" | "saving" | "ready" | "failed";
  completed: number;
  total: number;
}
export function parseOfflineProgress(value: unknown): OfflineProgress | null {
  if (!value || typeof value !== "object") return null;
  const p = value as OfflineProgress;
  if (
    p.type !== "OFFLINE_PROGRESS" ||
    p.version !== 1 ||
    typeof p.release !== "string" ||
    !p.release ||
    p.release.length > 100 ||
    !["checking", "saving", "ready", "failed"].includes(p.phase) ||
    !Number.isInteger(p.total) ||
    p.total < 1 ||
    p.total > 2000 ||
    !Number.isInteger(p.completed) ||
    p.completed < 0 ||
    p.completed > p.total ||
    (p.phase === "ready" && p.completed !== p.total)
  )
    return null;
  return {
    type: p.type,
    version: p.version,
    release: p.release,
    phase: p.phase,
    completed: p.completed,
    total: p.total,
  };
}

/** Ports isolate replies to this worker; closing also rejects already queued replies. */
export function subscribeOfflineProgress(
  worker: Pick<ServiceWorker, "postMessage"> &
    Partial<Pick<ServiceWorker, "state">>,
  update: (progress: OfflineProgress) => void,
  Channel: typeof MessageChannel = MessageChannel,
): () => void {
  const channel = new Channel();
  let closed = false;
  const close = () => {
    closed = true;
    channel.port1.onmessage = null;
    channel.port1.close();
    channel.port2.close();
  };
  channel.port1.onmessage = (event) => {
    if (closed) return;
    const progress = parseOfflineProgress(event.data);
    if (!progress) return;
    update(progress);
    if (progress.phase === "ready" || progress.phase === "failed") close();
  };
  try {
    worker.postMessage(
      {
        type: "OFFLINE_PROGRESS",
        preparing: worker.state === "installing" || worker.state === "parsed",
      },
      [channel.port2],
    );
  } catch {
    close();
  }
  return close;
}
