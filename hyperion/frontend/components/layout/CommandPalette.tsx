"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search, LayoutDashboard, FolderKanban, Rocket, Map, FileText, MessageSquare,
  BarChart3, GitBranch, Sparkles, Workflow, Settings, Plus
} from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { useAppStore } from "@/lib/store/useAppStore";
import { PROJECTS, TASKS } from "@/lib/api/mockData";

interface Item {
  id: string;
  label: string;
  sublabel?: string;
  icon: React.ReactNode;
  href?: string;
  group: "actions" | "nav" | "results";
}

export function CommandPalette() {
  const { t } = useI18n();
  const router = useRouter();
  const open = useAppStore((s) => s.commandPaletteOpen);
  const setOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  const navItems: Item[] = useMemo(
    () => [
      { id: "n1", label: t("nav.dashboard"), icon: <LayoutDashboard size={16} />, href: "/dashboard", group: "nav" },
      { id: "n2", label: t("nav.projects"), icon: <FolderKanban size={16} />, href: "/projects", group: "nav" },
      { id: "n3", label: t("nav.sprints"), icon: <Rocket size={16} />, href: "/sprints", group: "nav" },
      { id: "n4", label: t("nav.roadmap"), icon: <Map size={16} />, href: "/roadmap", group: "nav" },
      { id: "n5", label: t("nav.documents"), icon: <FileText size={16} />, href: "/documents", group: "nav" },
      { id: "n6", label: t("nav.chat"), icon: <MessageSquare size={16} />, href: "/chat", group: "nav" },
      { id: "n7", label: t("nav.analytics"), icon: <BarChart3 size={16} />, href: "/analytics", group: "nav" },
      { id: "n8", label: t("nav.git"), icon: <GitBranch size={16} />, href: "/git", group: "nav" },
      { id: "n9", label: t("nav.ai"), icon: <Sparkles size={16} />, href: "/ai", group: "nav" },
      { id: "n10", label: t("nav.automation"), icon: <Workflow size={16} />, href: "/automation", group: "nav" },
      { id: "n11", label: t("nav.settings"), icon: <Settings size={16} />, href: "/settings", group: "nav" }
    ],
    [t]
  );

  const results: Item[] = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const projectMatches: Item[] = PROJECTS.filter((p) => p.name.toLowerCase().includes(q) || p.key.toLowerCase().includes(q))
      .slice(0, 4)
      .map((p) => ({ id: p.id, label: p.name, sublabel: p.key, icon: <span>{p.icon}</span>, href: `/projects/${p.id}`, group: "results" as const }));
    const taskMatches: Item[] = TASKS.filter((tk) => tk.title.toLowerCase().includes(q) || tk.key.toLowerCase().includes(q))
      .slice(0, 5)
      .map((tk) => ({ id: tk.id, label: tk.title, sublabel: tk.key, icon: <FolderKanban size={16} />, href: `/projects/${tk.projectId}`, group: "results" as const }));
    return [...projectMatches, ...taskMatches];
  }, [query]);

  const actionItems: Item[] = [
    { id: "a1", label: t("tasks.newTask"), icon: <Plus size={16} />, href: "/projects", group: "actions" },
    { id: "a2", label: t("projects.newProject"), icon: <Plus size={16} />, href: "/projects", group: "actions" }
  ];

  const list = query.trim() ? results : [...actionItems, ...navItems];

  useEffect(() => setActiveIndex(0), [query]);

  function go(item: Item) {
    if (item.href) router.push(item.href as any);
    setOpen(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") { e.preventDefault(); setActiveIndex((i) => Math.min(list.length - 1, i + 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActiveIndex((i) => Math.max(0, i - 1)); }
    if (e.key === "Enter" && list[activeIndex]) go(list[activeIndex]);
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="hy-card hy-acrylic w-full max-w-xl shadow-win-flyout overflow-hidden"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.15 }}
            >
              <div className="flex items-center gap-2 px-4 h-12 border-b border-border">
                <Search size={16} className="text-fg-subtle" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder={t("commandPalette.placeholder")}
                  className="flex-1 bg-transparent outline-none text-sm placeholder:text-fg-subtle"
                />
              </div>
              <div className="max-h-[50vh] overflow-y-auto py-1.5">
                {list.length === 0 && (
                  <div className="px-4 py-6 text-center text-sm text-fg-subtle">{t("commandPalette.noResults")}</div>
                )}
                {list.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => go(item)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`hy-focus-ring flex w-full items-center gap-3 px-4 py-2 text-sm text-start ${
                      idx === activeIndex ? "bg-accent/12 text-accent" : "text-fg hover:bg-bg-elevated"
                    }`}
                  >
                    <span className="text-fg-subtle">{item.icon}</span>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.sublabel && <span className="text-xs text-fg-subtle">{item.sublabel}</span>}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
