"use client";
import React, { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { Task } from "@/lib/types/domain";

const DAY_WIDTH = 34;
const PRIORITY_COLOR: Record<string, string> = {
  URGENT: "var(--hy-danger)", HIGH: "var(--hy-warning)", MEDIUM: "var(--hy-accent)", LOW: "var(--hy-fg-subtle)"
};

function daysBetween(a: Date, b: Date) { return Math.round((b.getTime() - a.getTime()) / 86400000); }

export function TimelineView({ tasks, onOpenTask }: { tasks: Task[]; onOpenTask: (t: Task) => void }) {
  const { t } = useI18n();
  const scoped = useMemo(() => tasks.filter((tk) => tk.startDate && tk.dueDate), [tasks]);

  const { rangeStart, totalDays } = useMemo(() => {
    if (scoped.length === 0) return { rangeStart: new Date(), totalDays: 30 };
    const starts = scoped.map((t) => new Date(t.startDate!).getTime());
    const ends = scoped.map((t) => new Date(t.dueDate!).getTime());
    const min = new Date(Math.min(...starts));
    const max = new Date(Math.max(...ends));
    min.setDate(min.getDate() - 2);
    max.setDate(max.getDate() + 2);
    return { rangeStart: min, totalDays: Math.max(14, daysBetween(min, max)) };
  }, [scoped]);

  const dayTicks = useMemo(() => Array.from({ length: totalDays }, (_, i) => {
    const d = new Date(rangeStart);
    d.setDate(d.getDate() + i);
    return d;
  }), [rangeStart, totalDays]);

  const todayOffset = daysBetween(rangeStart, new Date());

  return (
    <div className="hy-card overflow-x-auto">
      <div style={{ width: Math.max(800, totalDays * DAY_WIDTH + 220) }}>
        {/* Header scale */}
        <div className="flex sticky top-0 z-10 bg-bg-card border-b border-border">
          <div className="w-[220px] shrink-0 px-3 py-2 text-xs font-semibold text-fg-subtle">Task</div>
          <div className="flex hy-gantt-grid" style={{ backgroundSize: `${DAY_WIDTH}px 100%` }}>
            {dayTicks.map((d, i) => (
              <div key={i} className="shrink-0 text-center text-[10px] text-fg-subtle py-2 border-e border-border-subtle" style={{ width: DAY_WIDTH }}>
                {d.getDate() === 1 || i === 0 ? d.toLocaleDateString(undefined, { month: "short", day: "numeric" }) : d.getDate()}
              </div>
            ))}
          </div>
        </div>

        {/* Rows */}
        <div className="relative">
          {todayOffset >= 0 && todayOffset < totalDays && (
            <div
              className="absolute top-0 bottom-0 w-px bg-danger/60 z-[1]"
              style={{ left: 220 + todayOffset * DAY_WIDTH }}
            />
          )}
          {scoped.map((tk) => {
            const offset = Math.max(0, daysBetween(rangeStart, new Date(tk.startDate!)));
            const span = Math.max(1, daysBetween(new Date(tk.startDate!), new Date(tk.dueDate!)) + 1);
            return (
              <div key={tk.id} className="flex items-center border-b border-border-subtle last:border-0">
                <div className="w-[220px] shrink-0 px-3 py-2 text-xs truncate">
                  <span className="font-mono text-fg-subtle me-1.5">{tk.key}</span>{tk.title}
                </div>
                <div className="relative py-2 hy-gantt-grid" style={{ width: totalDays * DAY_WIDTH, backgroundSize: `${DAY_WIDTH}px 100%`, height: 40 }}>
                  <button
                    onClick={() => onOpenTask(tk)}
                    className="absolute top-1.5 h-6 rounded-win-sm text-[11px] text-white px-2 flex items-center truncate shadow-sm hover:opacity-90"
                    style={{ left: offset * DAY_WIDTH, width: Math.max(24, span * DAY_WIDTH - 4), backgroundColor: PRIORITY_COLOR[tk.priority] }}
                    title={tk.title}
                  >
                    {tk.title}
                  </button>
                </div>
              </div>
            );
          })}
          {scoped.length === 0 && <p className="px-3 py-8 text-sm text-fg-subtle text-center">No scheduled tasks with start/due dates yet.</p>}
        </div>
      </div>
    </div>
  );
}
