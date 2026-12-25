// Must match the timezone in apps/api/src/game/get-today.ts
const GAME_TIMEZONE = "America/Toronto";

const SECONDS_PER_DAY = 24 * 60 * 60;

// How many seconds are left until midnight in Toronto
export function secondsUntilMidnight(now: Date): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: GAME_TIMEZONE,
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);

  const get = (type: string): number => Number(parts.find((p) => p.type === type)?.value);

  const secondsToday = get("hour") * 3600 + get("minute") * 60 + get("second");
  return SECONDS_PER_DAY - secondsToday;
}

// 3725000 ms -> "01:02:05". Never goes below 00:00:00.
export function formatCountdown(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds].map((n) => String(n).padStart(2, "0")).join(":");
}
