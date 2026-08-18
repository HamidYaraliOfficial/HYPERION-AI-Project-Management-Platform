"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, GitPullRequest, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { Task, TaskPriority, TaskStatus } from "@/lib/types/domain";
import { USERS } from "@/lib/api/mockData";
import { Avatar } from "@/components/ui/Avatar";
import { Textarea } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";

export function TaskDetailDrawer({
  task,
  onClose,
  onUpdate
}: {
  task: Task | null;
  onClose: () => void;
  onUpdate: (id: string, patch: Partial<Task>) => void;
}) {
  const { t } = useI18n();
  const [comment, setComment] = useState("");
  if (!task) return null;

  const assignee = USERS.find((u) => u.id === task.assigneeId);
  const reporter = USERS.find((u) => u.id === task.reporterId);
  const statusOptions: TaskStatus[] = ["BACKLOG", "TODO", "IN_PROGRESS", "REVIEW", "TESTING", "DONE"];
  const priorityOptions: TaskPriority[] = ["URGENT", "HIGH", "MEDIUM", "LOW"];

  function toggleChecklist(itemId: string) {
    if (!task) return;
    onUpdate(task.id, { checklist: task.checklist.map((c) => (c.id === itemId ? { ...c, done: !c.done } : c)) });
  }

  function addComment() {
    if (!comment.trim() || !task) return;
    onUpdate(task.id, { comments: [...task.comments, { id: `c${Date.now()}`, authorId: USERS[0].id, body: comment, createdAt: new Date().toISOString() }] });
    setComment("");
  }

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 bg-black/30 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.aside
        className="hy-mica fixed inset-y-0 end-0 z-50 w-full max-w-lg border-s border-border overflow-y-auto shadow-win-flyout"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 32, stiffness: 320 }}
      >
        <div className="flex items-center justify-between h-14 px-4 border-b border-border sticky top-0 bg-bg-mica z-10">
          <span className="text-xs font-mono text-fg-subtle">{task.key}</span>
          <button onClick={onClose} className="hy-focus-ring p-1.5 rounded-win-sm hover:bg-bg-elevated"><X size={16} /></button>
        </div>

        <div className="p-5 space-y-5">
          <input
            defaultValue={task.title}
            onBlur={(e) => onUpdate(task.id, { title: e.target.value })}
            className="w-full text-lg font-semibold bg-transparent outline-none hy-focus-ring rounded-win-sm -mx-1 px-1"
          />

          <div className="grid grid-cols-2 gap-3 text-sm">
            <Field label={t("tasks.view.kanban")}>
              <select value={task.status} onChange={(e) => onUpdate(task.id, { status: e.target.value as TaskStatus })} className="hy-focus-ring w-full bg-bg-card border border-border rounded-win-sm px-2 py-1.5 text-xs">
                {statusOptions.map((s) => <option key={s} value={s}>{t(`tasks.status.${s}`)}</option>)}
              </select>
            </Field>
            <Field label={t("tasks.priority.HIGH").length ? "Priority" : ""}>
              <select value={task.priority} onChange={(e) => onUpdate(task.id, { priority: e.target.value as TaskPriority })} className="hy-focus-ring w-full bg-bg-card border border-border rounded-win-sm px-2 py-1.5 text-xs">
                {priorityOptions.map((p) => <option key={p} value={p}>{t(`tasks.priority.${p}`)}</option>)}
              </select>
            </Field>
            <Field label={t("tasks.assignee")}>
              <div className="flex items-center gap-2"><Avatar user={assignee} size={22} /><span className="text-xs">{assignee?.name ?? "—"}</span></div>
            </Field>
            <Field label={t("tasks.reporter")}>
              <div className="flex items-center gap-2"><Avatar user={reporter} size={22} /><span className="text-xs">{reporter?.name ?? "—"}</span></div>
            </Field>
            <Field label={t("tasks.dueDate")}>
              <input
                type="date"
                defaultValue={task.dueDate ? task.dueDate.slice(0, 10) : ""}
                onChange={(e) => onUpdate(task.id, { dueDate: e.target.value ? new Date(e.target.value).toISOString() : null })}
                className="hy-focus-ring w-full bg-bg-card border border-border rounded-win-sm px-2 py-1.5 text-xs"
              />
            </Field>
            <Field label={t("tasks.estimate")}>
              <input
                type="number"
                defaultValue={task.estimatePoints ?? ""}
                onChange={(e) => onUpdate(task.id, { estimatePoints: e.target.value ? Number(e.target.value) : null })}
                className="hy-focus-ring w-full bg-bg-card border border-border rounded-win-sm px-2 py-1.5 text-xs"
              />
            </Field>
          </div>

          <div>
            <p className="text-xs font-semibold text-fg-subtle mb-1.5">Description</p>
            <Textarea
              rows={4}
              defaultValue={task.description}
              onBlur={(e) => onUpdate(task.id, { description: e.target.value })}
            />
          </div>

          {task.labels.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-fg-subtle mb-1.5">{t("tasks.labels")}</p>
              <div className="flex gap-1.5 flex-wrap">
                {task.labels.map((l) => <Badge key={l.id} color={l.color}>{l.name}</Badge>)}
              </div>
            </div>
          )}

          <div>
            <p className="text-xs font-semibold text-fg-subtle mb-1.5">{t("tasks.checklist")}</p>
            <div className="space-y-1.5">
              {task.checklist.map((c) => (
                <label key={c.id} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={c.done} onChange={() => toggleChecklist(c.id)} className="accent-accent" />
                  <span className={c.done ? "line-through text-fg-subtle" : ""}>{c.text}</span>
                </label>
              ))}
            </div>
          </div>

          {task.gitRefs.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-fg-subtle mb-1.5">{t("tasks.linkedCode")}</p>
              {task.gitRefs.map((g, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-accent">
                  <GitPullRequest size={14} /> {g.label} <span className="text-fg-subtle text-xs">{g.status}</span>
                </div>
              ))}
            </div>
          )}

          <div>
            <p className="text-xs font-semibold text-fg-subtle mb-1.5">{t("tasks.comments")}</p>
            <div className="space-y-3 mb-3">
              {task.comments.map((c) => {
                const author = USERS.find((u) => u.id === c.authorId);
                return (
                  <div key={c.id} className="flex gap-2">
                    <Avatar user={author} size={24} />
                    <div className="flex-1 hy-card p-2 text-sm">
                      <p className="text-xs font-medium mb-0.5">{author?.name}</p>
                      {c.body}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-2">
              <Textarea rows={2} value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t("tasks.addComment")} />
              <button onClick={addComment} className="hy-focus-ring self-end rounded-win bg-accent text-accent-fg p-2"><Plus size={14} /></button>
            </div>
          </div>
        </div>
      </motion.aside>
    </AnimatePresence>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] text-fg-subtle mb-1">{label}</p>
      {children}
    </div>
  );
}
