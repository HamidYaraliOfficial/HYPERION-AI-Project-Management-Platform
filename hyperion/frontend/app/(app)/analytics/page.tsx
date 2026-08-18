"use client";
import React, { useEffect, useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { Task, Project } from "@/lib/types/domain";
import { Card, CardHeader } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

const VELOCITY_DATA = [
  { sprint: "S20", points: 28 }, { sprint: "S21", points: 34 }, { sprint: "S22", points: 31 },
  { sprint: "S23", points: 40 }, { sprint: "S24", points: 37 }
];
const CYCLE_TIME_DATA = [
  { week: "W1", days: 3.2 }, { week: "W2", days: 2.8 }, { week: "W3", days: 3.6 },
  { week: "W4", days: 2.4 }, { week: "W5", days: 2.1 }
];
const PIE_COLORS = ["#0078d4", "#8764b8", "#00b7c3", "#e3008c", "#ff8c00"];

export default function AnalyticsPage() {
  const { t } = useI18n();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    api.listTasks().then(setTasks);
    api.listProjects().then(setProjects);
  }, []);

  const overdue = tasks.filter((tk) => tk.dueDate && new Date(tk.dueDate) < new Date() && tk.status !== "DONE").length;
  const overdueRate = tasks.length ? Math.round((overdue / tasks.length) * 100) : 0;

  const byProject = projects.map((p) => ({ name: p.key, value: tasks.filter((tk) => tk.projectId === p.id).length }));

  const health = projects.map((p) => {
    const pt = tasks.filter((tk) => tk.projectId === p.id);
    const done = pt.filter((tk) => tk.status === "DONE").length;
    const overduePt = pt.filter((tk) => tk.dueDate && new Date(tk.dueDate) < new Date() && tk.status !== "DONE").length;
    const score = Math.max(10, Math.min(100, Math.round((done / Math.max(1, pt.length)) * 70 + (1 - overduePt / Math.max(1, pt.length)) * 30)));
    return { project: p, score };
  });

  return (
    <div className="space-y-4 animate-fade-in">
      <h1 className="text-xl font-semibold">{t("analytics.title")}</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard label={t("analytics.cycleTime")} value="2.6d" />
        <MetricCard label={t("analytics.leadTime")} value="5.1d" />
        <MetricCard label={t("analytics.overdueRate")} value={`${overdueRate}%`} />
        <MetricCard label={t("analytics.productivity")} value="+12%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title={t("analytics.velocity")} />
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={VELOCITY_DATA} margin={{ left: -18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--hy-border-subtle)" />
                <XAxis dataKey="sprint" tick={{ fontSize: 11, fill: "var(--hy-fg-subtle)" }} />
                <YAxis tick={{ fontSize: 11, fill: "var(--hy-fg-subtle)" }} />
                <Tooltip contentStyle={{ background: "var(--hy-bg-card)", border: "1px solid var(--hy-border)", fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="points" fill="var(--hy-accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title={t("analytics.cycleTime")} />
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <LineChart data={CYCLE_TIME_DATA} margin={{ left: -18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--hy-border-subtle)" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "var(--hy-fg-subtle)" }} />
                <YAxis tick={{ fontSize: 11, fill: "var(--hy-fg-subtle)" }} />
                <Tooltip contentStyle={{ background: "var(--hy-bg-card)", border: "1px solid var(--hy-border)", fontSize: 12, borderRadius: 8 }} />
                <Line type="monotone" dataKey="days" stroke="var(--hy-accent)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader title="Tasks by project" />
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={byProject} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {byProject.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--hy-bg-card)", border: "1px solid var(--hy-border)", fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title={t("analytics.health")} />
          <div className="space-y-3">
            {health.map(({ project, score }) => (
              <div key={project.id}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span>{project.icon} {project.name}</span>
                  <span className={score > 70 ? "text-success" : score > 40 ? "text-warning" : "text-danger"}>{score}</span>
                </div>
                <ProgressBar value={score} color={score > 70 ? "var(--hy-success)" : score > 40 ? "var(--hy-warning)" : "var(--hy-danger)"} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-2xl font-semibold leading-none">{value}</p>
      <p className="text-xs text-fg-subtle mt-1.5">{label}</p>
    </Card>
  );
}
