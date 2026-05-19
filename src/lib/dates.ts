/** Date helpers for ticket queue and conversation UI. */

export function daysOpen(createdAt: string): number {
  return Math.floor(
    (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24)
  );
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString();
}
