"use client";
import React from "react";
import { Search, Bell, Sparkles, Sun, Moon, Palette, Check } from "lucide-react";
import { useI18n, LOCALE_META, type Locale } from "@/lib/i18n/i18n-context";
import { useTheme, THEME_META, type ThemeName } from "@/lib/theme/theme-context";
import { useAppStore } from "@/lib/store/useAppStore";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown";
import { WorkingHoursBadge } from "@/components/settings/WorkingHoursBadge";
import { CURRENT_USER } from "@/lib/api/mockData";

export function Topbar() {
  const { t, locale, setLocale } = useI18n();
  const { theme, setTheme } = useTheme();
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const setAiPanelOpen = useAppStore((s) => s.setAiPanelOpen);
  const notifications = useAppStore((s) => s.notifications);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <header className="hy-mica sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border px-4">
      <button
        onClick={() => setCommandPaletteOpen(true)}
        className="hy-focus-ring flex flex-1 max-w-md items-center gap-2 rounded-win border border-border bg-bg-card px-3 h-9 text-sm text-fg-subtle hover:border-accent/50 transition-colors"
      >
        <Search size={15} />
        <span className="flex-1 text-start truncate">{t("nav.search")}</span>
        <kbd className="hidden sm:inline-flex items-center rounded border border-border px-1.5 py-0.5 text-[10px] text-fg-subtle">
          Ctrl K
        </kbd>
      </button>

      <div className="hidden lg:block">
        <WorkingHoursBadge />
      </div>

      <div className="flex-1" />

      <button
        onClick={() => setAiPanelOpen(true)}
        className="hy-focus-ring flex items-center gap-1.5 rounded-win px-3 h-9 text-sm font-medium bg-accent/12 text-accent hover:bg-accent/20"
      >
        <Sparkles size={15} />
        <span className="hidden sm:inline">{t("nav.ai")}</span>
      </button>

      {/* Language switcher */}
      <Dropdown
        trigger={
          <button className="hy-focus-ring flex items-center gap-1 rounded-win h-9 px-2 text-sm text-fg-muted hover:bg-bg-elevated">
            {LOCALE_META[locale].flag}
          </button>
        }
        align="end"
      >
        {(close) => (
          <>
            {(Object.keys(LOCALE_META) as Locale[]).map((l) => (
              <DropdownItem
                key={l}
                active={l === locale}
                onClick={() => {
                  setLocale(l);
                  close();
                }}
              >
                <span>{LOCALE_META[l].flag}</span>
                <span className="flex-1">{LOCALE_META[l].label}</span>
                {l === locale && <Check size={14} />}
              </DropdownItem>
            ))}
          </>
        )}
      </Dropdown>

      {/* Theme switcher */}
      <Dropdown
        trigger={
          <button className="hy-focus-ring flex items-center justify-center h-9 w-9 rounded-win text-fg-muted hover:bg-bg-elevated">
            {THEME_META[theme].dark ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        }
        align="end"
      >
        {(close) => (
          <>
            <div className="px-3 py-1.5 text-[11px] font-semibold text-fg-subtle uppercase tracking-wide flex items-center gap-1">
              <Palette size={12} /> {t("common.theme")}
            </div>
            {(Object.keys(THEME_META) as ThemeName[]).map((th) => (
              <DropdownItem
                key={th}
                active={th === theme}
                onClick={() => {
                  setTheme(th);
                  close();
                }}
              >
                <span className="h-3 w-3 rounded-full border border-border" style={{ backgroundColor: THEME_META[th].swatch }} />
                <span className="flex-1">{THEME_META[th].label}</span>
                {th === theme && <Check size={14} />}
              </DropdownItem>
            ))}
          </>
        )}
      </Dropdown>

      {/* Notifications */}
      <a href="/notifications" className="hy-focus-ring relative flex items-center justify-center h-9 w-9 rounded-win text-fg-muted hover:bg-bg-elevated">
        <Bell size={16} />
        {unread > 0 && (
          <span className="absolute top-1 end-1 h-2 w-2 rounded-full bg-danger" />
        )}
      </a>

      <Avatar user={CURRENT_USER} size={30} />
    </header>
  );
}
