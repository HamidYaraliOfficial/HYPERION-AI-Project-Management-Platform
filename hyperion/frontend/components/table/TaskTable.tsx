"use client";
import React, { useMemo, useState } from "react";
import { ArrowUpDown, ChevronDown } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { Task, TaskPriority, TaskStatus } from "@/lib/types/domain";
import { USERS } from "@/lib/api/mockData";
import { Avatar } from "@/components/ui/Avatar";
import { PriorityBadge } from "@/components/ui/Badge";

type SortKey = "title" | "status" | "priority" | "dueDate" | "assignee";

export function TaskTable({
  tasks,
  onOpenTask,
  onUpdateTask
}: {
  tasks: Task[];
  onOpenTask: (t: Task) => void;
  onUpdateTask: (id: string, patch: Partial<Task>) => void;
}) {
  const { t } = useI18n();
  const [sortKey, setSortKey] = useState<SortKey>("dueDate");
  const [sortDir, setSortDir] = useState<1 | -1>(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const sorted = useMemo(() => {
    const copy = [...tasks];
    copy.sort((a, b) => {
      let av: string | number = "", bv: string | number = "";
      if (sortKey === "title") { av = a.title; bv = b.title; }
      if (sortKey === "status") { av = a.status; bv = b.status; }
      if (sortKey === "priority") { av = a.priority; bv = b.priority; }
      if (sortKey === "dueDate") { av = a.dueDate || ""; bv = b.dueDate || ""; }
      if (sortKey === "assignee") { av = a.assigneeId || ""; bv = b.assigneeId || ""; }
      return av < bv ? -1 * sortDir : av > bv ? 1 * sortDir : 0;
    });
    return copy;
  }, [tasks, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 1 ? -1 : 1));
    else { setSortKey(key); setSortDir(1); }
  }

  function toggleSelect(id: string) {
    setSelected((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const statusOptions: TaskStatus[] = ["BACKLOG", "TODO", "IN_PROGRESS", "REVIEW", "TESTING", "DONE"];
  const priorityOptions: TaskPriority[] = ["URGENT", "HIGH", "MEDIUM", "LOW"];

  return (
    <div className="hy-card overflow-hidden">
      {selected.size > 0 && (
        <div className="flex items-center gap-3 px-3 py-2 bg-accent/8 border-b border-border text-xs">
          <span className="font-medium text-accent">{selected.size} selected</span>
          <button className="text-fg-muted hover:text-fg" onClick={() => setSelected(new Set())}>Clear</button>
        </div>
      )}
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-start text-xs text-fg-subtle">
            <th className="w-9 px-3 py-2"></th>
            <Th label="Key" />
            <Th label={t("tasks.title")} onClick={() => toggleSort("title")} sortable />
            <Th label={t("tasks.view.kanban")} onClick={() => toggleSort("status")} sortable />
            <Th label={t("tasks.priority.HIGH").replace("High", "Priority")} onClick={() => toggleSort("priority")} sortable />
            <Th label={t("tasks.assignee")} onClick={() => toggleSort("assignee")} sortable />
            <Th label={t("tasks.dueDate")} onClick={() => toggleSort("dueDate")} sortable />
            <Th label={t("tasks.estimate")} />
          </tr>
        </thead>
        <tbody>
          {sorted.map((task) => {
            const assignee = USERS.find((u) => u.id === task.assigneeId);
            return (
              <tr key={task.id} className="border-b border-border-subtle last:border-0 hover:bg-bg-elevated/60 group">
                <td className="px-3 py-2">
                  <input type="checkbox" className="accent-accent" checked={selected.has(task.id)} onChange={() => toggleSelect(task.id)} />
                </td>
                <td className="px-2 py-2 font-mono text-xs text-fg-subtle whitespace-nowrap">{task.key}</td>
                <td className="px-2 py-2">
                  <button onClick={() => onOpenTask(task)} className="text-start hover:text-accent font-medium truncate max-w-[280px] block">
                    {task.title}
                  </button>
                </td>
                <td className="px-2 py-2">
                  <select
                    value={task.status}
                    onChange={(e) => onUpdateTask(task.id, { status: e.target.value as TaskStatus })}
                    className="hy-focus-ring bg-transparent text-xs rounded-win-sm border border-border px-1.5 py-1"
                  >
                    {statusOptions.map((s) => <option key={s} value={s}>{t(`tasks.status.${s}`)}</option>)}
                  </select>
                </td>
                <td className="px-2 py-2">
                  <select
                    value={task.priority}
                    onChange={(e) => onUpdateTask(task.id, { priority: e.target.value as TaskPriority })}
                    className="hy-focus-ring bg-transparent text-xs rounded-win-sm border border-border px-1.5 py-1"
                  >
                    {priorityOptions.map((p) => <option key={p} value={p}>{t(`tasks.priority.${p}`)}</option>)}
                  </select>
                </td>
                <td className="px-2 py-2"><div className="flex items-center gap-1.5"><Avatar user={assignee} size={22} /><span className="text-xs text-fg-muted hidden lg:inline">{assignee?.name}</span></div></td>
                <td className="px-2 py-2 text-xs text-fg-subtle whitespace-nowrap">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}</td>
                <td className="px-2 py-2 text-xs text-fg-subtle">{task.estimatePoints ?? "—"} pt</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Th({ label, onClick, sortable }: { label: string; onClick?: () => void; sortable?: boolean }) {
  return (
    <th className="px-2 py-2 font-medium">
      <button onClick={onClick} className={`flex items-center gap-1 ${sortable ? "hover:text-fg" : ""}`} disabled={!sortable}>
        {label}
        {sortable && <ArrowUpDown size={11} />}
      </button>
    </th>
  );
}
