"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { RoadmapItem, Project } from "@/lib/types/domain";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

const DAY_WIDTH = 6;
const STATUS_COLOR: Record<string, string> = {
  PLANNED: "bg-info/15 text-info", IN_PROGRESS: "bg-accent/15 text-accent", AT_RISK: "bg-danger/15 text-danger", DONE: "bg-success/15 text-success"
};

function daysBetween(a: Date, b: Date) { return Math.round((b.getTime() - a.getTime()) / 86400000); }

export default function RoadmapPage() {
  const { t } = useI18n();
  const [items, setItems] = useState<RoadmapItem[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    api.listRoadmap().then(setItems);
    api.listProjects().then(setProjects);
  }, []);

  const { rangeStart, totalDays } = useMemo(() => {
    if (items.length === 0) return { rangeStart: new Date(), totalDays: 90 };
    const min = new Date(Math.min(...items.map((i) => new Date(i.start).getTime())));
    const max = new Date(Math.max(...items.map((i) => new Date(i.end).getTime())));
    min.setDate(min.getDate() - 5);
    return { rangeStart: min, totalDays: Math.max(60, daysBetween(min, max) + 10) };
  }, [items]);

  const months = useMemo(() => {
    const arr: { label: string; offset: number }[] = [];
    const d = new Date(rangeStart);
    d.setDate(1);
    while (daysBetween(rangeStart, d) < totalDays) {
      arr.push({ label: d.toLocaleDateString(undefined, { month: "short" }), offset: Math.max(0, daysBetween(rangeStart, d)) });
      d.setMonth(d.getMonth() + 1);
    }
    return arr;
  }, [rangeStart, totalDays]);

  return (
    <div className="space-y-4 animate-fade-in">
      <h1 className="text-xl font-semibold">{t("roadmap.title")}</h1>

      <Card className="overflow-x-auto">
        <div style={{ width: Math.max(900, totalDays * DAY_WIDTH + 260) }}>
          <div className="flex border-b border-border mb-2">
            <div className="w-[240px] shrink-0" />
            <div className="relative flex-1" style={{ height: 26 }}>
              {months.map((m, i) => (
                <span key={i} className="absolute text-[11px] text-fg-subtle" style={{ left: m.offset * DAY_WIDTH }}>{m.label}</span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {items.map((item) => {
              const project = projects.find((p) => p.id === item.projectId);
              const offset = Math.max(0, daysBetween(rangeStart, new Date(item.start)));
              const span = Math.max(6, daysBetween(new Date(item.start), new Date(item.end)));
              return (
                <div key={item.id} className="flex items-center">
                  <div className="w-[240px] shrink-0 pe-3">
                    <p className="text-sm font-medium truncate flex items-center gap-1.5">
                      {project && <span>{project.icon}</span>} {item.title}
                    </p>
                    <Badge className={`${STATUS_COLOR[item.status]} mt-1`}>{t(`roadmap.status.${item.status}`)}</Badge>
                  </div>
                  <div className="relative flex-1" style={{ height: 34 }}>
                    <div
                      className="absolute top-1.5 h-7 rounded-win-sm overflow-hidden border border-border shadow-sm"
                      style={{ left: offset * DAY_WIDTH, width: span * DAY_WIDTH, backgroundColor: `${project?.color ?? "#0078d4"}22` }}
                    >
                      <div className="h-full" style={{ width: `${item.progress}%`, backgroundColor: project?.color ?? "#0078d4" }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}
