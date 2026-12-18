// Only bounded numeric aggregates from the local dotfiles health snapshot.
export function harnessPage(raw: string, now: number, page: number): string | undefined {
  try {
    const data = JSON.parse(raw);
    const count = (n: unknown): number => {
      if (typeof n !== "number" || !Number.isFinite(n) || n < 0) throw Error();
      return Math.min(9999, Math.round(n));
    };
    if (!Number.isInteger(data.at) || Math.abs(now / 1000 - data.at) > 3600) return;
    if (page === 1) {
      const calls = count(data.routes["kev-cluster"] ?? 0);
      return `Kev ${calls}\n${count(data.fallback)} local\n${count(data.issues.length)} alerts`;
    }
    if (page === 2) {
      const p = data.memory.pending;
      return `Memory\n${count(p.count)} queued\n${count(p.oldest_hours)}h oldest`;
    }
    if (page === 3) {
      return `Models\n${count(data.retries)} retries\n${count(data.higher_tier)} tier+`;
    }
  } catch { return; }
}
