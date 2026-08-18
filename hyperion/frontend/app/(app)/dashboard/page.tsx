"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2, AlertTriangle, Rocket, GitBranch, FileText, Sparkles, Clock, ArrowUpRight
} from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { Task, Sprint, Project, ActivityEntry, DocPage, PullRequest } from "@/lib/types/domain";
import { CURRENT_USER, USERS, PROJECTS } from "@/lib/api/mockData";
import { Card, CardHeader } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { PriorityBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { WorkingHoursBadge } from "@/components/settings/WorkingHoursBadge";

function userById(id?: string | null) { return USERS.find((u) => u.id === id); }

export default function DashboardPage() {
  const { t } = useI18n();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [sprints, setSprints] = useState<Sprint[]>([]);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [docs, setDocs] = useState<DocPage[]>([]);
  const [prs, setPrs] = useState<PullRequest[]>([]);

  useEffect(() => {
    api.listTasks().then(setTasks);
    api.listSprints().then(setSprints);
    api.listActivity().then(setActivity);
    api.listDocs().then(setDocs);
    api.listPullRequests().then(setPrs);
  }, []);

  const myTasks = tasks.filter((tk) => tk.assigneeId === CURRENT_USER.id && tk.status !== "DONE");
  const now = new Date();
  const dueToday = tasks.filter((tk) => tk.dueDate && new Date(tk.dueDate).toDateString() === now.toDateString());
  const overdue = tasks.filter((tk) => tk.dueDate && new Date(tk.dueDate) < now && tk.status !== "DONE");
  const activeSprints = sprints.filter((s) => s.status === "ACTIVE");
  const upcoming = [...tasks]
    .filter((tk) => tk.dueDate && new Date(tk.dueDate) > now && tk.status !== "DONE")
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold">{t("dashboard.greeting", { name: CURRENT_USER.name.split(" ")[0] })}</h1>
          <p className="text-sm text-fg-subtle mt-0.5">{t("dashboard.subtitle")}</p>
        </div>
        <div className="lg:hidden"><WorkingHoursBadge /></div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard icon={<CheckCircle2 size={16} />} label={t("dashboard.myTasks")} value={myTasks.length} color="var(--hy-accent)" />
        <StatCard icon={<Clock size={16} />} label={t("dashboard.dueToday")} value={dueToday.length} color="var(--hy-warning)" />
        <StatCard icon={<AlertTriangle size={16} />} label={t("dashboard.overdue")} value={overdue.length} color="var(--hy-danger)" />
        <StatCard icon={<Rocket size={16} />} label={t("dashboard.activeSprints")} value={activeSprints.length} color="var(--hy-success)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader title={t("dashboard.myTasks")} action={<Link href="/projects" className="text-xs text-accent flex items-center gap-0.5 hover:underline">{t("common.viewAll")} <ArrowUpRight size={12} /></Link>} />
          {myTasks.length === 0 ? (
            <EmptyState icon={<CheckCircle2 size={28} />} title={t("dashboard.myTasks")} />
          ) : (
            <div className="divide-y divide-border-subtle">
              {myTasks.slice(0, 6).map((tk) => (
                <Link key={tk.id} href={`/projects/${tk.projectId}`} className="flex items-center gap-3 py-2.5 hover:bg-bg-elevated -mx-2 px-2 rounded-win-sm transition-colors">
                  <span className="text-xs font-mono text-fg-subtle w-16 shrink-0">{tk.key}</span>
                  <span className="flex-1 text-sm truncate">{tk.title}</span>
                  <PriorityBadge priority={tk.priority} label={t(`tasks.priority.${tk.priority}`)} />
                  {tk.dueDate && <span className="text-xs text-fg-subtle w-20 text-end shrink-0">{new Date(tk.dueDate).toLocaleDateString()}</span>}
                </Link>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title={t("dashboard.aiRecommendations")} action={<Sparkles size={14} className="text-accent" />} />
          <div className="space-y-2.5">
            {overdue.length > 0 && (
              <RecTile text={`${overdue.length} task${overdue.length > 1 ? "s are" : " is"} overdue — consider reprioritizing.`} />
            )}
            <RecTile text="Sara is trending under capacity this sprint — good candidate for new work." />
            <RecTile text="AI Copilot project has 1 at-risk dependency in Git integration." />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader title={t("dashboard.projectProgress")} />
          <div className="space-y-3">
            {PROJECTS.map((p) => {
              const projTasks = tasks.filter((tk) => tk.projectId === p.id);
              const done = projTasks.filter((tk) => tk.status === "DONE").length;
              const pct = projTasks.length ? Math.round((done / projTasks.length) * 100) : 0;
              return (
                <div key={p.id}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="flex items-center gap-1.5"><span>{p.icon}</span>{p.name}</span>
                    <span className="text-fg-subtle">{pct}%</span>
                  </div>
                  <ProgressBar value={pct} color={p.color} />
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <CardHeader title={t("dashboard.teamActivity")} />
          <div className="space-y-3">
            {activity.slice(0, 5).map((a) => {
              const u = userById(a.actorId);
              return (
                <div key={a.id} className="flex items-start gap-2.5">
                  <Avatar user={u} size={24} />
                  <p className="text-xs text-fg-muted leading-snug">
                    <span className="font-medium text-fg">{u?.name}</span> {a.verb} <span className="text-fg">{a.target}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <CardHeader title={t("dashboard.upcomingDeadlines")} />
          <div className="space-y-2">
            {upcoming.map((tk) => (
              <div key={tk.id} className="flex items-center justify-between text-xs">
                <span className="truncate flex-1">{tk.title}</span>
                <span className="text-fg-subtle shrink-0 ms-2">{new Date(tk.dueDate!).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title={t("dashboard.recentDocuments")} action={<FileText size={14} className="text-fg-subtle" />} />
          <div className="space-y-2">
            {docs.map((d) => (
              <Link key={d.id} href={`/documents/${d.id}`} className="flex items-center gap-2 text-sm py-1.5 hover:text-accent">
                <span>{d.icon}</span><span className="truncate">{d.title}</span>
              </Link>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title={t("dashboard.gitActivity")} action={<GitBranch size={14} className="text-fg-subtle" />} />
          <div className="space-y-2">
            {prs.map((pr) => (
              <div key={pr.id} className="flex items-center justify-between text-sm py-1">
                <span className="truncate flex-1">#{pr.number} {pr.title}</span>
                <span className={`text-xs shrink-0 ms-2 ${pr.status === "MERGED" ? "text-accent" : "text-success"}`}>{pr.status}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: number; color: string }) {
  return (
    <Card className="flex items-center gap-3">
      <div className="h-9 w-9 rounded-win flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}1f`, color }}>
        {icon}
      </div>
      <div>
        <p className="text-xl font-semibold leading-none">{value}</p>
        <p className="text-xs text-fg-subtle mt-1">{label}</p>
      </div>
    </Card>
  );
}

function RecTile({ text }: { text: string }) {
  return (
    <div className="rounded-win-sm border border-accent/20 bg-accent/5 px-3 py-2 text-xs text-fg-muted leading-relaxed">
      {text}
    </div>
  );
}
