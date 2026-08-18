import type { WorkingHoursConfig } from "@/lib/types/domain";

const DAY_ORDER: (keyof WorkingHoursConfig["days"])[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

export const DEFAULT_WORKING_HOURS: WorkingHoursConfig = {
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC",
  days: {
    sun: { enabled: false, open: "09:00", close: "18:00" },
    mon: { enabled: true, open: "09:00", close: "18:00" },
    tue: { enabled: true, open: "09:00", close: "18:00" },
    wed: { enabled: true, open: "09:00", close: "18:00" },
    thu: { enabled: true, open: "09:00", close: "18:00" },
    fri: { enabled: true, open: "09:00", close: "17:00" },
    sat: { enabled: false, open: "09:00", close: "18:00" }
  }
};

function parseHM(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (h <= 0) return `${m}m`;
  if (m <= 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export interface WorkingHoursStatus {
  isOpen: boolean;
  hasAnyHours: boolean;
  label: "openNow" | "closedNow" | "closedAllWeek";
  minutesUntilChange: number | null;
  nextChangeDay: keyof WorkingHoursConfig["days"] | null;
  nextChangeTime: string | null;
  isNextChangeTomorrowOrLater: boolean;
}

/**
 * Computes live open/closed status against the current instant and returns
 * everything needed to render "Opens in 2h 15m" / "Closes in 40m" style copy.
 * Pure function of (config, now) so it is fully unit-testable.
 */
export function computeWorkingHoursStatus(config: WorkingHoursConfig, now: Date = new Date()): WorkingHoursStatus {
  const hasAnyHours = Object.values(config.days).some((d) => d.enabled);
  if (!hasAnyHours) {
    return {
      isOpen: false,
      hasAnyHours: false,
      label: "closedAllWeek",
      minutesUntilChange: null,
      nextChangeDay: null,
      nextChangeTime: null,
      isNextChangeTomorrowOrLater: false
    };
  }

  const nowDayIndex = now.getDay(); // 0 = Sunday
  const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const todayKey = DAY_ORDER[nowDayIndex];
  const today = config.days[todayKey];

  if (today.enabled) {
    const openM = parseHM(today.open);
    const closeM = parseHM(today.close);
    if (nowMinutes >= openM && nowMinutes < closeM) {
      return {
        isOpen: true,
        hasAnyHours: true,
        label: "openNow",
        minutesUntilChange: closeM - nowMinutes,
        nextChangeDay: todayKey,
        nextChangeTime: today.close,
        isNextChangeTomorrowOrLater: false
      };
    }
  }

  // Currently closed — scan forward (today remainder, then next 7 days) to find the next opening.
  for (let offset = 0; offset <= 7; offset++) {
    const dayIndex = (nowDayIndex + offset) % 7;
    const key = DAY_ORDER[dayIndex];
    const day = config.days[key];
    if (!day.enabled) continue;
    const openM = parseHM(day.open);
    if (offset === 0 && openM <= nowMinutes) continue; // already passed today
    const minutesUntil = offset === 0 ? openM - nowMinutes : (24 * 60 - nowMinutes) + (offset - 1) * 24 * 60 + openM;
    return {
      isOpen: false,
      hasAnyHours: true,
      label: "closedNow",
      minutesUntilChange: minutesUntil,
      nextChangeDay: key,
      nextChangeTime: day.open,
      isNextChangeTomorrowOrLater: offset > 0
    };
  }

  return {
    isOpen: false,
    hasAnyHours: true,
    label: "closedNow",
    minutesUntilChange: null,
    nextChangeDay: null,
    nextChangeTime: null,
    isNextChangeTomorrowOrLater: false
  };
}

export function formatMinutes(minutes: number): string {
  return formatDuration(minutes);
}

export const WORKING_HOURS_DAY_ORDER = DAY_ORDER;
