"use client";

import { create } from "zustand";
import type { AppNotification, WorkingHoursConfig } from "@/lib/types/domain";
import { DEFAULT_WORKING_HOURS } from "@/lib/utils/workingHours";

interface AppState {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;

  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (v: boolean) => void;

  aiPanelOpen: boolean;
  setAiPanelOpen: (v: boolean) => void;

  notifications: AppNotification[];
  setNotifications: (n: AppNotification[]) => void;
  markAllRead: () => void;

  workingHours: WorkingHoursConfig;
  setWorkingHours: (w: WorkingHoursConfig) => void;

  activeChannelId: string;
  setActiveChannelId: (id: string) => void;
}

const WH_KEY = "hyperion.workingHours";

function loadWorkingHours(): WorkingHoursConfig {
  if (typeof window === "undefined") return DEFAULT_WORKING_HOURS;
  try {
    const raw = localStorage.getItem(WH_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_WORKING_HOURS;
  } catch {
    return DEFAULT_WORKING_HOURS;
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  sidebarCollapsed: false,
  toggleSidebar: () => set({ sidebarCollapsed: !get().sidebarCollapsed }),

  commandPaletteOpen: false,
  setCommandPaletteOpen: (v) => set({ commandPaletteOpen: v }),

  aiPanelOpen: false,
  setAiPanelOpen: (v) => set({ aiPanelOpen: v }),

  notifications: [],
  setNotifications: (n) => set({ notifications: n }),
  markAllRead: () => set({ notifications: get().notifications.map((n) => ({ ...n, read: true })) }),

  workingHours: DEFAULT_WORKING_HOURS,
  setWorkingHours: (w) => {
    if (typeof window !== "undefined") localStorage.setItem(WH_KEY, JSON.stringify(w));
    set({ workingHours: w });
  },

  activeChannelId: "ch2",
  setActiveChannelId: (id) => set({ activeChannelId: id })
}));

// Hydrate working hours from localStorage once on the client.
if (typeof window !== "undefined") {
  useAppStore.setState({ workingHours: loadWorkingHours() });
}
