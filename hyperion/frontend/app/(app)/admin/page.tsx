"use client";
import React, { useState } from "react";
import {
  Building2, Users, ShieldCheck, CreditCard, Sparkles, Plug, Webhook, ScrollText, Flag, Activity
} from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { USERS, PROJECTS } from "@/lib/api/mockData";
import { Avatar } from "@/components/ui/Avatar";

const SECTIONS = [
  { id: "orgs", icon: Building2, key: "admin.organizations" },
  { id: "users", icon: Users, key: "admin.users" },
  { id: "roles", icon: ShieldCheck, key: "admin.roles" },
  { id: "billing", icon: CreditCard, key: "admin.billing" },
  { id: "aiUsage", icon: Sparkles, key: "admin.aiUsage" },
  { id: "integrations", icon: Plug, key: "admin.integrations" },
  { id: "webhooks", icon: Webhook, key: "admin.webhooks" },
  { id: "audit", icon: ScrollText, key: "admin.auditLogs" },
  { id: "flags", icon: Flag, key: "admin.featureFlags" },
  { id: "health", icon: Activity, key: "admin.systemHealth" }
] as const;

export default function AdminPage() {
  const { t } = useI18n();
  const [active, setActive] = useState<(typeof SECTIONS)[number]["id"]>("users");

  return (
    <div className="space-y-4 animate-fade-in">
      <h1 className="text-xl font-semibold">{t("admin.title")}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4">
        <Card className="p-2 h-fit">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <button key={s.id} onClick={() => setActive(s.id)}
                className={`w-full flex items-center gap-2.5 rounded-win px-3 py-2 text-sm text-start transition-colors ${active === s.id ? "bg-accent/12 text-accent font-medium" : "text-fg-muted hover:bg-bg-elevated"}`}>
                <Icon size={16} />{t(s.key)}
              </button>
            );
          })}
        </Card>

        <Card>
          {active === "users" && (
            <>
              <CardHeader title={t("admin.users")} />
              <table className="w-full text-sm">
                <thead><tr className="text-start text-xs text-fg-subtle border-b border-border">
                  <th className="py-2">User</th><th>Role</th><th>Title</th><th>Status</th>
                </tr></thead>
                <tbody>
                  {USERS.map((u) => (
                    <tr key={u.id} className="border-b border-border-subtle last:border-0">
                      <td className="py-2"><div className="flex items-center gap-2"><Avatar user={u} size={26} /><span>{u.name}</span></div></td>
                      <td><Badge className="bg-accent/12 text-accent">{u.role}</Badge></td>
                      <td className="text-fg-muted text-xs">{u.title}</td>
                      <td>{u.online ? <Badge className="bg-success/15 text-success">Online</Badge> : <Badge className="bg-fg-subtle/15 text-fg-muted">Offline</Badge>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {active === "orgs" && (
            <>
              <CardHeader title={t("admin.organizations")} />
              <div className="hy-card p-3 flex items-center justify-between">
                <div><p className="text-sm font-medium">HYPERION Labs</p><p className="text-xs text-fg-subtle">{PROJECTS.length} projects · {USERS.length} members</p></div>
                <Badge className="bg-accent/12 text-accent">BUSINESS</Badge>
              </div>
            </>
          )}

          {active === "health" && (
            <>
              <CardHeader title={t("admin.systemHealth")} />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[["API", "Healthy"], ["PostgreSQL", "Healthy"], ["Redis", "Healthy"], ["Job Workers", "Healthy"]].map(([k, v]) => (
                  <div key={k} className="rounded-win bg-bg-elevated px-3 py-2.5">
                    <p className="text-xs text-fg-subtle">{k}</p>
                    <p className="text-sm font-medium text-success mt-0.5">● {v}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {!["users", "orgs", "health"].includes(active) && (
            <>
              <CardHeader title={t(SECTIONS.find((s) => s.id === active)!.key)} />
              <p className="text-sm text-fg-subtle">Connect this panel to your backend&apos;s admin API (<code className="text-xs">/api/v1/admin/{active}</code>) for live data.</p>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
