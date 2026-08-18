"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  LayoutDashboard, FolderKanban, Rocket, Map, FileText, MessageSquare, Bell,
  BarChart3, GitBranch, Sparkles, Workflow, Settings, ShieldCheck, ChevronsLeft, ChevronsRight
} from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { useAppStore } from "@/lib/store/useAppStore";

const NAV = [
  { href: "/dashboard", key: "nav.dashboard", icon: LayoutDashboard },
  { href: "/projects", key: "nav.projects", icon: FolderKanban },
  { href: "/sprints", key: "nav.sprints", icon: Rocket },
  { href: "/roadmap", key: "nav.roadmap", icon: Map },
  { href: "/documents", key: "nav.documents", icon: FileText },
  { href: "/chat", key: "nav.chat", icon: MessageSquare },
  { href: "/notifications", key: "nav.notifications", icon: Bell },
  { href: "/analytics", key: "nav.analytics", icon: BarChart3 },
  { href: "/git", key: "nav.git", icon: GitBranch },
  { href: "/ai", key: "nav.ai", icon: Sparkles },
  { href: "/automation", key: "nav.automation", icon: Workflow }
];

const NAV_BOTTOM = [
  { href: "/settings", key: "nav.settings", icon: Settings },
  { href: "/admin", key: "nav.admin", icon: ShieldCheck }
];

export function Sidebar() {
  const { t } = useI18n();
  const pathname = usePathname();
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useAppStore((s) => s.toggleSidebar);

  return (
    <aside
      className={clsx(
        "hy-mica hidden md:flex flex-col shrink-0 border-e border-border h-screen sticky top-0 transition-[width] duration-200",
        collapsed ? "w-[68px]" : "w-[248px]"
      )}
    >
      <div className="flex items-center gap-2 px-4 h-14 shrink-0">
        <div className="w-7 h-7 rounded-win bg-accent text-accent-fg flex items-center justify-center font-bold text-sm shrink-0">
          H
        </div>
        {!collapsed && <span className="font-semibold text-[15px] tracking-tight">{t("common.appName")}</span>}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href as any}
              className={clsx(
                "hy-focus-ring group relative flex items-center gap-3 rounded-win px-2.5 py-2 text-sm transition-colors",
                active ? "bg-accent/12 text-accent font-medium" : "text-fg-muted hover:bg-bg-elevated hover:text-fg"
              )}
              title={collapsed ? t(item.key) : undefined}
            >
              {active && <span className="absolute start-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-accent" />}
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span className="truncate">{t(item.key)}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="px-2 py-2 border-t border-border-subtle space-y-0.5">
        {NAV_BOTTOM.map((item) => {
          const Icon = item.icon;
          const active = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href as any}
              className={clsx(
                "hy-focus-ring flex items-center gap-3 rounded-win px-2.5 py-2 text-sm transition-colors",
                active ? "bg-accent/12 text-accent font-medium" : "text-fg-muted hover:bg-bg-elevated hover:text-fg"
              )}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span className="truncate">{t(item.key)}</span>}
            </Link>
          );
        })}
        <button
          onClick={toggleSidebar}
          className="hy-focus-ring flex w-full items-center gap-3 rounded-win px-2.5 py-2 text-sm text-fg-subtle hover:bg-bg-elevated hover:text-fg"
        >
          {collapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
