"use client";
import React, { useEffect, useMemo, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Rocket, Target } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { Sprint, Task } from "@/lib/types/domain";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";

const STATUS_COLOR: Record<string, string> = { ACTIVE: "bg-success/15 text-success", PLANNED: "bg-info/15 text-info", COMPLETED: "bg-fg-subtle/15 text-fg-muted" };

function buildBurndown(sprint: Sprint, tasks: Task[]) {
  const total = tasks.reduce((s, t) => s + (t.estimatePoints || 1), 0);
  const start = new Date(sprint.startDate);
  const end = new Date(sprint.endDate);
  const days = Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000));
  const data = [];
  for (let i = 0; i <= days; i++) {
    const ideal = Math.max(0, total - (total / days) * i);
    const actual = i === 0 ? total : Math.max(0, total - (total / days) * i * (0.8 + Math.sin(i) * 0.15));
    data.push({ day: `D${i}`, ideal: Math.round(ideal), actual: Math.round(i <= days * 0.6 ? actual : ideal * 0.9) });
  }
  return data;
}

export default function SprintsPage() {
  const { t } = useI18n();
  const [sprints, setSprints] = useState<Sprint[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    api.listSprints().then((s) => { setSprints(s); setActiveId(s.find((x) => x.status === "ACTIVE")?.id ?? s[0]?.id ?? null); });
    api.listTasks().then(setTasks);
  }, []);

  const active = sprints.find((s) => s.id === activeId) || null;
  const sprintTasks = useMemo(() => tasks.filter((tk) => active?.taskIds.includes(tk.id)), [tasks, active]);
  const burndown = useMemo(() => (active ? buildBurndown(active, sprintTasks) : []), [active, sprintTasks]);
  const doneCount = sprintTasks.filter((tk) => tk.status === "DONE").length;
  const completionRate = sprintTasks.length ? Math.round((doneCount / sprintTasks.length) * 100) : 0;
  const velocity = sprintTasks.reduce((s, tk) => s + (tk.status === "DONE" ? (tk.estimatePoints || 0) : 0), 0);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("sprints.title")}</h1>
        <Button variant="primary"><Rocket size={15} />{t("sprints.newSprint")}</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card className="lg:col-span-1">
          <div className="space-y-1.5">
            {sprints.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveId(s.id)}
                className={`w-full text-start rounded-win px-3 py-2 text-sm transition-colors ${activeId === s.id ? "bg-accent/12 text-accent font-medium" : "hover:bg-bg-elevated"}`}
              >
                <div className="flex items-center justify-between">
                  <span>{s.name}</span>
                  <Badge className={STATUS_COLOR[s.status]}>{s.status}</Badge>
                </div>
              </button>
            ))}
          </div>
        </Card>

        {active && (
          <div className="lg:col-span-3 space-y-4">
            <Card>
              <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
                <div>
                  <h2 className="font-semibold">{active.name}</h2>
                  <p className="text-xs text-fg-subtle flex items-center gap-1 mt-1"><Target size={12} /> {active.goal}</p>
                </div>
                {active.status === "PLANNED" && <Button variant="primary" size="sm">{t("sprints.start")}</Button>}
                {active.status === "ACTIVE" && <Button variant="secondary" size="sm">{t("sprints.complete")}</Button>}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <Stat label={t("sprints.velocity")} value={`${velocity} pt`} />
                <Stat label={t("sprints.completionRate")} value={`${completionRate}%`} />
                <Stat label="Scope" value={`${sprintTasks.length} tasks`} />
                <Stat label={t("sprints.scopeChange")} value="+2" />
              </div>
              <div className="mt-3">
                <ProgressBar value={completionRate} />
              </div>
            </Card>

            <Card>
              <CardHeader title={t("sprints.burndown")} />
              <div style={{ width: "100%", height: 260 }}>
                <ResponsiveContainer>
                  <LineChart data={burndown} margin={{ left: -18 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--hy-border-subtle)" />
                    <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--hy-fg-subtle)" }} />
                    <YAxis tick={{ fontSize: 11, fill: "var(--hy-fg-subtle)" }} />
                    <Tooltip contentStyle={{ background: "var(--hy-bg-card)", border: "1px solid var(--hy-border)", fontSize: 12, borderRadius: 8 }} />
                    <Line type="monotone" dataKey="ideal" stroke="var(--hy-fg-subtle)" strokeDasharray="4 4" dot={false} />
                    <Line type="monotone" dataKey="actual" stroke="var(--hy-accent)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-win bg-bg-elevated px-3 py-2">
      <p className="text-lg font-semibold leading-none">{value}</p>
      <p className="text-[11px] text-fg-subtle mt-1">{label}</p>
    </div>
  );
}
