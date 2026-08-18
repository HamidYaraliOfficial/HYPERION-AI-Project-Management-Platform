"use client";
import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { Clock } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { useAppStore } from "@/lib/store/useAppStore";
import { computeWorkingHoursStatus, formatMinutes, WORKING_HOURS_DAY_ORDER } from "@/lib/utils/workingHours";

export function WorkingHoursBadge({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();
  const workingHours = useAppStore((s) => s.workingHours);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;

  const status = computeWorkingHoursStatus(workingHours, now);

  if (!status.hasAnyHours) {
    return (
      <div className={clsx("flex items-center gap-1.5 text-xs text-fg-subtle", compact && "px-1")}>
        <Clock size={13} />
        {!compact && <span>{t("workingHours.closedAllWeek")}</span>}
      </div>
    );
  }

  let text: string;
  if (status.isOpen) {
    text = status.minutesUntilChange != null
      ? t("workingHours.closesIn", { time: formatMinutes(status.minutesUntilChange) })
      : t("workingHours.openNow");
  } else if (status.minutesUntilChange != null && status.nextChangeDay) {
    if (status.isNextChangeTomorrowOrLater) {
      const dayLabel = t(`workingHours.day.${status.nextChangeDay}`);
      text = t("workingHours.opensOn", { day: dayLabel, time: status.nextChangeTime || "" });
    } else {
      text = t("workingHours.opensIn", { time: formatMinutes(status.minutesUntilChange) });
    }
  } else {
    text = t("workingHours.closedNow");
  }

  return (
    <div
      className={clsx(
        "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        status.isOpen ? "bg-success/12 text-success" : "bg-fg-subtle/12 text-fg-muted"
      )}
      title={`${t("workingHours.timezone")}: ${workingHours.timezone}`}
    >
      <span className={clsx("h-1.5 w-1.5 rounded-full", status.isOpen ? "bg-success" : "bg-fg-subtle")} />
      {status.isOpen ? t("workingHours.openNow") : t("workingHours.closedNow")}
      {!compact && <span className="text-fg-subtle font-normal">· {text}</span>}
    </div>
  );
}
