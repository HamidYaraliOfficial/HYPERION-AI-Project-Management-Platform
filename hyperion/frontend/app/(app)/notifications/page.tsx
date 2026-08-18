"use client";
import React, { useEffect } from "react";
import { Bell, AtSign, MessageCircle, Clock, Rocket, GitBranch, Sparkles, CheckCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { api } from "@/lib/api/client";
import { useAppStore } from "@/lib/store/useAppStore";
import type { NotificationType } from "@/lib/types/domain";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

const ICONS: Record<NotificationType, React.ReactNode> = {
  ASSIGNMENT: <Bell size={15} />,
  MENTION: <AtSign size={15} />,
  COMMENT: <MessageCircle size={15} />,
  DEADLINE: <Clock size={15} />,
  SPRINT: <Rocket size={15} />,
  GIT: <GitBranch size={15} />,
  AI: <Sparkles size={15} />
};

export default function NotificationsPage() {
  const { t } = useI18n();
  const notifications = useAppStore((s) => s.notifications);
  const setNotifications = useAppStore((s) => s.setNotifications);
  const markAllRead = useAppStore((s) => s.markAllRead);

  useEffect(() => { api.listNotifications().then(setNotifications); }, [setNotifications]);

  async function markAll() {
    await api.markAllNotificationsRead();
    markAllRead();
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("notifications.title")}</h1>
        <Button variant="ghost" size="sm" onClick={markAll}><CheckCheck size={14} />{t("notifications.markAllRead")}</Button>
      </div>

      {notifications.length === 0 ? (
        <EmptyState icon={<Bell size={28} />} title={t("notifications.empty")} />
      ) : (
        <Card className="divide-y divide-border-subtle p-0">
          {notifications.map((n) => (
            <div key={n.id} className={`flex gap-3 px-4 py-3 ${!n.read ? "bg-accent/5" : ""}`}>
              <div className="h-8 w-8 rounded-win bg-accent/12 text-accent flex items-center justify-center shrink-0">
                {ICONS[n.type]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-fg-subtle mt-0.5">{n.body}</p>
              </div>
              <span className="text-[11px] text-fg-subtle shrink-0">{new Date(n.createdAt).toLocaleDateString()}</span>
              {!n.read && <span className="h-2 w-2 rounded-full bg-accent shrink-0 mt-1.5" />}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
