"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { Project, Task } from "@/lib/types/domain";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, PriorityBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { USERS } from "@/lib/api/mockData";
import { Avatar } from "@/components/ui/Avatar";

const STATUS_COLOR: Record<string, string> = { ACTIVE: "bg-success/15 text-success", PLANNING: "bg-info/15 text-info", ON_HOLD: "bg-warning/15 text-warning", ARCHIVED: "bg-fg-subtle/15 text-fg-muted" };

export default function ProjectsPage() {
  const { t } = useI18n();
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    api.listProjects().then(setProjects);
    api.listTasks().then(setTasks);
  }, []);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("projects.title")}</h1>
        <Button variant="primary"><Plus size={15} />{t("projects.newProject")}</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((p) => {
          const projTasks = tasks.filter((tk) => tk.projectId === p.id);
          const done = projTasks.filter((tk) => tk.status === "DONE").length;
          const pct = projTasks.length ? Math.round((done / projTasks.length) * 100) : 0;
          const members = USERS.filter((u) => p.memberIds.includes(u.id));
          return (
            <Link key={p.id} href={`/projects/${p.id}`}>
              <Card className="h-full hover:border-accent/40 transition-colors cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{p.icon}</span>
                    <div>
                      <p className="font-semibold text-sm leading-none">{p.name}</p>
                      <p className="text-[11px] text-fg-subtle mt-1 font-mono">{p.key}</p>
                    </div>
                  </div>
                  <Badge className={STATUS_COLOR[p.status]}>{t(`projects.status.${p.status}`)}</Badge>
                </div>
                <p className="text-xs text-fg-muted line-clamp-2 mb-3">{p.description}</p>
                <div className="flex items-center gap-1.5 mb-3">
                  <PriorityBadge priority={p.priority} label={t(`tasks.priority.${p.priority}`)} />
                  {p.tags.map((tag) => <Badge key={tag} className="bg-bg-elevated text-fg-subtle">#{tag}</Badge>)}
                </div>
                <div className="mb-3">
                  <div className="flex items-center justify-between text-[11px] text-fg-subtle mb-1">
                    <span>{done}/{projTasks.length} tasks</span><span>{pct}%</span>
                  </div>
                  <ProgressBar value={pct} color={p.color} />
                </div>
                <div className="flex items-center -space-x-2 rtl:space-x-reverse">
                  {members.slice(0, 5).map((m) => <Avatar key={m.id} user={m} size={24} />)}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
