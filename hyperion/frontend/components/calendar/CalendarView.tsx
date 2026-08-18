"use client";
import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { Task } from "@/lib/types/domain";
import { Button } from "@/components/ui/Button";

const PRIORITY_DOT: Record<string, string> = { URGENT: "bg-danger", HIGH: "bg-warning", MEDIUM: "bg-info", LOW: "bg-fg-subtle" };

export function CalendarView({ tasks, onOpenTask, onReschedule }: { tasks: Task[]; onOpenTask: (t: Task) => void; onReschedule: (id: string, date: string) => void }) {
  const { t } = useI18n();
  const [cursor, setCursor] = useState(new Date());
  const [dragTaskId, setDragTaskId] = useState<string | null>(null);

  const monthLabel = cursor.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  const weeks = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    while (cells.length % 7 !== 0) cells.push(null);
    const rows: (Date | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
    return rows;
  }, [cursor]);

  const tasksByDay = useMemo(() => {
    const map: Record<string, Task[]> = {};
    tasks.forEach((tk) => {
      if (!tk.dueDate) return;
      const key = new Date(tk.dueDate).toDateString();
      (map[key] ||= []).push(tk);
    });
    return map;
  }, [tasks]);

  const dayNames = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, i + 7).toLocaleDateString(undefined, { weekday: "short" }));

  return (
    <div className="hy-card p-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold">{monthLabel}</h3>
        <div className="flex items-center gap-1">
          <Button size="icon" variant="ghost" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}><ChevronLeft size={16} /></Button>
          <Button size="sm" variant="ghost" onClick={() => setCursor(new Date())}>{t("common.today")}</Button>
          <Button size="icon" variant="ghost" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}><ChevronRight size={16} /></Button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-[11px] text-fg-subtle mb-1">
        {dayNames.map((d) => <div key={d} className="px-2 py-1 text-center">{d}</div>)}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {weeks.flat().map((date, i) => {
          const isToday = date && date.toDateString() === new Date().toDateString();
          const dayTasks = date ? tasksByDay[date.toDateString()] || [] : [];
          return (
            <div
              key={i}
              onDragOver={(e) => date && e.preventDefault()}
              onDrop={() => {
                if (date && dragTaskId) onReschedule(dragTaskId, date.toISOString());
                setDragTaskId(null);
              }}
              className={`min-h-[92px] rounded-win-sm border p-1.5 ${date ? "border-border-subtle bg-bg-elevated/30" : "border-transparent"} ${isToday ? "ring-1 ring-accent" : ""}`}
            >
              {date && (
                <>
                  <p className={`text-[11px] mb-1 ${isToday ? "text-accent font-semibold" : "text-fg-subtle"}`}>{date.getDate()}</p>
                  <div className="space-y-1">
                    {dayTasks.slice(0, 3).map((tk) => (
                      <button
                        key={tk.id}
                        draggable
                        onDragStart={() => setDragTaskId(tk.id)}
                        onClick={() => onOpenTask(tk)}
                        className="w-full flex items-center gap-1 text-[11px] truncate rounded-win-sm bg-bg-card border border-border px-1 py-0.5 hover:border-accent/50"
                      >
                        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${PRIORITY_DOT[tk.priority]}`} />
                        <span className="truncate">{tk.title}</span>
                      </button>
                    ))}
                    {dayTasks.length > 3 && <p className="text-[10px] text-fg-subtle ps-1">+{dayTasks.length - 3} more</p>}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
