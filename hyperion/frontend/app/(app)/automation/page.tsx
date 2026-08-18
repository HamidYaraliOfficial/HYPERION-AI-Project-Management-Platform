"use client";
import React, { useEffect, useState } from "react";
import { Plus, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import type { AutomationRule } from "@/lib/types/domain";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function AutomationPage() {
  const { t } = useI18n();
  const [rules, setRules] = useState<AutomationRule[]>([]);

  useEffect(() => { api.listAutomations().then(setRules); }, []);

  async function toggle(id: string) {
    setRules((rs) => rs.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));
    await api.toggleAutomation(id);
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("automation.title")}</h1>
        <Button variant="primary"><Plus size={15} />{t("automation.newRule")}</Button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {rules.map((r) => (
          <Card key={r.id} className="flex items-center gap-4 flex-wrap">
            <div className="h-9 w-9 rounded-win bg-accent/12 text-accent flex items-center justify-center shrink-0"><Zap size={16} /></div>
            <div className="flex-1 min-w-[240px]">
              <p className="text-sm font-medium">{r.name}</p>
              <p className="text-xs text-fg-subtle mt-0.5">
                <span className="text-fg-muted">{t("automation.trigger")}</span> {r.trigger} · <span className="text-fg-muted">{t("automation.condition")}</span> {r.condition} · <span className="text-fg-muted">{t("automation.action")}</span> {r.action}
              </p>
            </div>
            <div className="text-xs text-fg-subtle shrink-0">{r.runsCount} {t("automation.runs").toLowerCase()}</div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0">
              <input type="checkbox" checked={r.enabled} onChange={() => toggle(r.id)} className="sr-only peer" />
              <div className="w-9 h-5 bg-bg-elevated border border-border rounded-full peer-checked:bg-accent transition-colors" />
              <div className="absolute start-0.5 top-0.5 h-4 w-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4 rtl:peer-checked:-translate-x-4" />
            </label>
          </Card>
        ))}
      </div>
    </div>
  );
}
