"use client";
import React, { useMemo, useState } from "react";
import {
  DndContext, DragOverlay, PointerSensor, useSensor, useSensors, closestCorners, type DragEndEvent, type DragStartEvent
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useDroppable } from "@dnd-kit/core";
import { MessageSquare, Paperclip, GitPullRequest } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { Task, TaskStatus } from "@/lib/types/domain";
import { USERS } from "@/lib/api/mockData";
import { Avatar } from "@/components/ui/Avatar";
import { PriorityBadge } from "@/components/ui/Badge";

const COLUMNS: TaskStatus[] = ["BACKLOG", "TODO", "IN_PROGRESS", "REVIEW", "TESTING", "DONE"];

function TaskCard({ task, onOpen }: { task: Task; onOpen: (t: Task) => void }) {
  const { t } = useI18n();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id });
  const assignee = USERS.find((u) => u.id === task.assigneeId);

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onClick={() => onOpen(task)}
      className={`hy-card p-2.5 mb-2 cursor-grab active:cursor-grabbing hover:border-accent/40 transition-colors ${isDragging ? "hy-drag-ghost" : ""}`}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[11px] font-mono text-fg-subtle">{task.key}</span>
        <PriorityBadge priority={task.priority} label={t(`tasks.priority.${task.priority}`)} />
      </div>
      <p className="text-sm font-medium leading-snug mb-2 line-clamp-2">{task.title}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-fg-subtle">
          {task.checklist.length > 0 && (
            <span className="flex items-center gap-0.5 text-[11px]">
              {task.checklist.filter((c) => c.done).length}/{task.checklist.length}
            </span>
          )}
          {task.attachments > 0 && <span className="flex items-center gap-0.5 text-[11px]"><Paperclip size={11} />{task.attachments}</span>}
          {task.gitRefs.length > 0 && <GitPullRequest size={12} />}
          {task.comments.length > 0 && <span className="flex items-center gap-0.5 text-[11px]"><MessageSquare size={11} />{task.comments.length}</span>}
        </div>
        <Avatar user={assignee} size={22} />
      </div>
    </div>
  );
}

function Column({ status, tasks, onOpen }: { status: TaskStatus; tasks: Task[]; onOpen: (t: Task) => void }) {
  const { t } = useI18n();
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div className="flex flex-col w-72 shrink-0">
      <div className="flex items-center justify-between px-1 mb-2">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold">{t(`tasks.status.${status}`)}</span>
          <span className="text-xs text-fg-subtle bg-bg-elevated rounded-full px-1.5">{tasks.length}</span>
        </div>
      </div>
      <div
        ref={setNodeRef}
        className={`flex-1 rounded-win p-1.5 min-h-[120px] transition-colors ${isOver ? "bg-accent/8 ring-1 ring-accent/30" : "bg-bg-elevated/40"}`}
      >
        <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onOpen={onOpen} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}

export function KanbanBoard({
  tasks,
  onChangeStatus,
  onOpenTask
}: {
  tasks: Task[];
  onChangeStatus: (taskId: string, status: TaskStatus) => void;
  onOpenTask: (task: Task) => void;
}) {
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const grouped = useMemo(() => {
    const map: Record<TaskStatus, Task[]> = { BACKLOG: [], TODO: [], IN_PROGRESS: [], REVIEW: [], TESTING: [], DONE: [] };
    tasks.forEach((t) => map[t.status].push(t));
    return map;
  }, [tasks]);

  function handleDragStart(e: DragStartEvent) {
    setActiveTask(tasks.find((t) => t.id === e.active.id) || null);
  }

  function handleDragEnd(e: DragEndEvent) {
    setActiveTask(null);
    const { active, over } = e;
    if (!over) return;
    const overId = String(over.id);
    const targetStatus = (COLUMNS as string[]).includes(overId)
      ? (overId as TaskStatus)
      : tasks.find((t) => t.id === overId)?.status;
    if (targetStatus) onChangeStatus(String(active.id), targetStatus);
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-3 overflow-x-auto pb-4">
        {COLUMNS.map((status) => (
          <Column key={status} status={status} tasks={grouped[status]} onOpen={onOpenTask} />
        ))}
      </div>
      <DragOverlay>{activeTask && <div className="w-72"><TaskCard task={activeTask} onOpen={() => {}} /></div>}</DragOverlay>
    </DndContext>
  );
}
