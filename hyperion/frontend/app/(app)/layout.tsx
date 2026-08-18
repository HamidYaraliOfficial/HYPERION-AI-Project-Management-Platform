"use client";
import React, { useEffect } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { AIAssistantPanel } from "@/components/ai/AIAssistantPanel";
import { useAppStore } from "@/lib/store/useAppStore";
import { api } from "@/lib/api/client";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const setNotifications = useAppStore((s) => s.setNotifications);

  useEffect(() => {
    api.listNotifications().then(setNotifications);
  }, [setNotifications]);

  return (
    <div className="flex min-h-screen bg-bg text-fg">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar />
        <main className="flex-1 min-w-0 px-4 md:px-6 py-5 max-w-[1600px] w-full mx-auto">{children}</main>
      </div>
      <CommandPalette />
      <AIAssistantPanel />
    </div>
  );
}
