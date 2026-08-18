"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Plus, LayoutGrid, Table2, CalendarDays, GanttChartSquare, Archive, Copy } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { Project, Task, TaskStatus } from "@/lib/types/domain";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown";
import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import { TaskTable } from "@/components/table/TaskTable";
import { CalendarView } from "@/components/calendar/CalendarView";
import { TimelineView } from "@/components/timeline/TimelineView";
import { TaskDetailDrawer } from "@/components/table/TaskDetailDrawer";
import { Avatar } from "@/components/ui/Avatar";
import { USERS } from "@/lib/api/mockData";

export default function ProjectDetailPage() {
  const { t } = useI18n();
  const params = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [view, setView] = useState("kanban");
  const [openTask, setOpenTask] = useState<Task | null>(null);

  useEffect(() => {
    api.getProject(params.id).then(setProject);
    api.listTasks(params.id).then(setTasks);
  }, [params.id]);

  function updateTask(id: string, patch: Partial<Task>) {
    setTasks((prev) => prev.map((tk) => (tk.id === id ? { ...tk, ...patch } : tk)));
    setOpenTask((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
    api.updateTask(id, patch);
  }

  if (!project) return <div className="text-sm text-fg-subtle">{t("common.loading")}</div>;

  const members = USERS.filter((u) => project.memberIds.includes(u.id));

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{project.icon}</span>
          <div>
            <h1 className="text-xl font-semibold leading-none">{project.name}</h1>
            <p className="text-xs text-fg-subtle mt-1 font-mono">{project.key} · {tasks.length} tasks</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center -space-x-2 rtl:space-x-reverse me-2">
            {members.map((m) => <Avatar key={m.id} user={m} size={26} />)}
          </div>
          <Button variant="primary"><Plus size={15} />{t("tasks.newTask")}</Button>
          <Dropdown trigger={<Button variant="ghost" size="icon">⋯</Button>} align="end">
            {() => (
              <>
                <DropdownItem><Copy size={14} />{t("projects.duplicate")}</DropdownItem>
                <DropdownItem><Archive size={14} />{t("projects.archive")}</DropdownItem>
              </>
            )}
          </Dropdown>
        </div>
      </div>

      <Tabs
        active={view}
        onChange={setView}
        tabs={[
          { id: "kanban", label: t("tasks.view.kanban"), icon: <LayoutGrid size={14} /> },
          { id: "table", label: t("tasks.view.table"), icon: <Table2 size={14} /> },
          { id: "calendar", label: t("tasks.view.calendar"), icon: <CalendarDays size={14} /> },
          { id: "timeline", label: t("tasks.view.timeline"), icon: <GanttChartSquare size={14} /> }
        ]}
      />

      <div>
        {view === "kanban" && (
          <KanbanBoard
            tasks={tasks}
            onChangeStatus={(id, status) => updateTask(id, { status: status as TaskStatus })}
            onOpenTask={setOpenTask}
          />
        )}
        {view === "table" && <TaskTable tasks={tasks} onOpenTask={setOpenTask} onUpdateTask={updateTask} />}
        {view === "calendar" && (
          <CalendarView tasks={tasks} onOpenTask={setOpenTask} onReschedule={(id, date) => updateTask(id, { dueDate: date })} />
        )}
        {view === "timeline" && <TimelineView tasks={tasks} onOpenTask={setOpenTask} />}
      </div>

      <TaskDetailDrawer task={openTask} onClose={() => setOpenTask(null)} onUpdate={updateTask} />
    </div>
  );
}
