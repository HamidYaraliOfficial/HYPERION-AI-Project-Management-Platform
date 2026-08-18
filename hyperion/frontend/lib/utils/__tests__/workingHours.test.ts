import { describe, it, expect } from "vitest";
import { computeWorkingHoursStatus, DEFAULT_WORKING_HOURS } from "../workingHours";
import type { WorkingHoursConfig } from "@/lib/types/domain";

const config: WorkingHoursConfig = {
  timezone: "UTC",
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

function at(dayOfWeek: number, hh: number, mm: number): Date {
  // 2024-01-01 was a Monday (dayOfWeek 1); build a date with the given weekday.
  const base = new Date(2024, 0, 1 + ((dayOfWeek + 6) % 7));
  base.setHours(hh, mm, 0, 0);
  return base;
}

describe("computeWorkingHoursStatus", () => {
  it("reports open during business hours", () => {
    const status = computeWorkingHoursStatus(config, at(1, 10, 0)); // Monday 10:00
    expect(status.isOpen).toBe(true);
    expect(status.label).toBe("openNow");
  });

  it("reports closed before opening and counts down correctly", () => {
    const status = computeWorkingHoursStatus(config, at(1, 7, 0)); // Monday 07:00, opens 09:00
    expect(status.isOpen).toBe(false);
    expect(status.minutesUntilChange).toBe(120);
    expect(status.isNextChangeTomorrowOrLater).toBe(false);
  });

  it("rolls over to the next enabled day when closed for the week", () => {
    const status = computeWorkingHoursStatus(config, at(6, 12, 0)); // Saturday, disabled
    expect(status.isOpen).toBe(false);
    expect(status.nextChangeDay).toBe("mon");
    expect(status.isNextChangeTomorrowOrLater).toBe(true);
  });

  it("flags closedAllWeek when nothing is enabled", () => {
    const empty: WorkingHoursConfig = {
      timezone: "UTC",
      days: {
        sun: { enabled: false, open: "09:00", close: "18:00" },
        mon: { enabled: false, open: "09:00", close: "18:00" },
        tue: { enabled: false, open: "09:00", close: "18:00" },
        wed: { enabled: false, open: "09:00", close: "18:00" },
        thu: { enabled: false, open: "09:00", close: "18:00" },
        fri: { enabled: false, open: "09:00", close: "18:00" },
        sat: { enabled: false, open: "09:00", close: "18:00" }
      }
    };
    const status = computeWorkingHoursStatus(empty, at(1, 10, 0));
    expect(status.hasAnyHours).toBe(false);
    expect(status.label).toBe("closedAllWeek");
  });

  it("DEFAULT_WORKING_HOURS has Mon–Fri enabled and weekend disabled", () => {
    expect(DEFAULT_WORKING_HOURS.days.mon.enabled).toBe(true);
    expect(DEFAULT_WORKING_HOURS.days.sun.enabled).toBe(false);
  });
});
