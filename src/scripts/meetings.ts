/** Meeting dates: the nth Saturdays of a month, reckoned in Nepal time (UTC+5:45). */
const NEPAL_OFFSET = 345 * 60_000;
const DAY = 86_400_000;

/** Days of the month (1-31) that are the given nth Saturdays. `month` is 0-based. */
export function meetingDays(year: number, month: number, weeks: number[]): number[] {
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const firstSaturday = 1 + ((6 - firstWeekday + 7) % 7);
  return weeks.map((w) => firstSaturday + (w - 1) * 7);
}

/** Next meeting that has not started yet. Returned as a UTC date holding the Nepal calendar day. */
export function nextMeeting(now: Date, weeks: number[], start: string) {
  const local = new Date(now.getTime() + NEPAL_OFFSET);
  const [h = 0, m = 0] = start.split(':').map(Number);
  for (let i = 0; i < 3; i++) {
    const first = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + i, 1));
    for (const d of meetingDays(first.getUTCFullYear(), first.getUTCMonth(), weeks)) {
      const date = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), d));
      if (date.getTime() + (h * 60 + m) * 60_000 > local.getTime()) {
        const today = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
        return { date, daysAway: Math.round((date.getTime() - today) / DAY) };
      }
    }
  }
  throw new Error('No meeting found');
}
