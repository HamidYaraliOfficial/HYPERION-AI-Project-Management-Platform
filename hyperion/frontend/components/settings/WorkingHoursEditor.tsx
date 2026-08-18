"use client";
import React, { useState } from "react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { useAppStore } from "@/lib/store/useAppStore";
import { WORKING_HOURS_DAY_ORDER } from "@/lib/utils/workingHours";
import type { WorkingHoursConfig } from "@/lib/types/domain";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { WorkingHoursBadge } from "./WorkingHoursBadge";

export function WorkingHoursEditor() {
  const { t } = useI18n();
  const workingHours = useAppStore((s) => s.workingHours);
  const setWorkingHours = useAppStore((s) => s.setWorkingHours);
  const [draft, setDraft] = useState<WorkingHoursConfig>(workingHours);
  const [savedFlash, setSavedFlash] = useState(false);

  function updateDay(day: keyof WorkingHoursConfig["days"], patch: Partial<WorkingHoursConfig["days"][typeof day]>) {
    setDraft((d) => ({ ...d, days: { ...d.days, [day]: { ...d.days[day], ...patch } } }));
  }

  function save() {
    setWorkingHours(draft);
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <p className="text-xs text-fg-subtle max-w-md">{t("settings.businessHoursDesc")}</p>
        <WorkingHoursBadge />
      </div>

      <div className="flex items-center gap-2 max-w-xs">
        <label className="text-xs text-fg-muted w-24 shrink-0">{t("workingHours.timezone")}</label>
        <Input
          value={draft.timezone}
          onChange={(e) => setDraft((d) => ({ ...d, timezone: e.target.value }))}
          placeholder="Europe/Berlin"
        />
      </div>

      <div className="hy-card divide-y divide-border-subtle overflow-hidden">
        {WORKING_HOURS_DAY_ORDER.map((day) => {
          const config = draft.days[day];
          return (
            <div key={day} className="flex items-center gap-3 px-3 py-2.5 flex-wrap">
              <label className="flex items-center gap-2 w-32 shrink-0 text-sm">
                <input
                  type="checkbox"
                  checked={config.enabled}
                  onChange={(e) => updateDay(day, { enabled: e.target.checked })}
                  className="accent-accent h-4 w-4"
                />
                {t(`workingHours.day.${day}`)}
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-fg-subtle">{t("workingHours.open")}</span>
                <Input
                  type="time"
                  disabled={!config.enabled}
                  value={config.open}
                  onChange={(e) => updateDay(day, { open: e.target.value })}
                  className="w-28"
                />
                <span className="text-xs text-fg-subtle">{t("workingHours.close")}</span>
                <Input
                  type="time"
                  disabled={!config.enabled}
                  value={config.close}
                  onChange={(e) => updateDay(day, { close: e.target.value })}
                  className="w-28"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <Button variant="primary" onClick={save}>{t("workingHours.save")}</Button>
        {savedFlash && <span className="text-xs text-success">{t("workingHours.saved")}</span>}
      </div>
    </div>
  );
}
