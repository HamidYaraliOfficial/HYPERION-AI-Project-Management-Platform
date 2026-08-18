"use client";
import React, { useState } from "react";
import {
  User, Building2, Bell, Palette, Keyboard, ShieldCheck, Sparkles, Plug, Workflow, CreditCard, SlidersHorizontal, Clock
} from "lucide-react";
import { useI18n, LOCALE_META, type Locale } from "@/lib/i18n/i18n-context";
import { useTheme, THEME_META, type ThemeName, type Density } from "@/lib/theme/theme-context";
import { Card, CardHeader } from "@/components/ui/Card";
import { WorkingHoursEditor } from "@/components/settings/WorkingHoursEditor";

const SECTIONS = [
  { id: "profile", icon: User, key: "settings.profile" },
  { id: "workspace", icon: Building2, key: "settings.workspace" },
  { id: "businessHours", icon: Clock, key: "settings.businessHours" },
  { id: "notifications", icon: Bell, key: "settings.notifications" },
  { id: "appearance", icon: Palette, key: "settings.appearance" },
  { id: "shortcuts", icon: Keyboard, key: "settings.shortcuts" },
  { id: "security", icon: ShieldCheck, key: "settings.security" },
  { id: "ai", icon: Sparkles, key: "settings.aiSettings" },
  { id: "integrations", icon: Plug, key: "settings.integrations" },
  { id: "automation", icon: Workflow, key: "settings.automationSettings" },
  { id: "billing", icon: CreditCard, key: "settings.billing" },
  { id: "advanced", icon: SlidersHorizontal, key: "settings.advanced" }
] as const;

const SHORTCUTS = [
  { keys: "Ctrl K", action: "Open command palette / search" },
  { keys: "C", action: "Create task" },
  { keys: "G then P", action: "Go to Projects" },
  { keys: "G then T", action: "Go to Tasks" },
  { keys: "G then D", action: "Go to Dashboard" },
  { keys: "?", action: "Show all shortcuts" }
];

export default function SettingsPage() {
  const { t, locale, setLocale } = useI18n();
  const { theme, setTheme, density, setDensity } = useTheme();
  const [active, setActive] = useState<(typeof SECTIONS)[number]["id"]>("businessHours");

  return (
    <div className="space-y-4 animate-fade-in">
      <h1 className="text-xl font-semibold">{t("settings.title")}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-4">
        <Card className="p-2 h-fit">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`w-full flex items-center gap-2.5 rounded-win px-3 py-2 text-sm text-start transition-colors ${active === s.id ? "bg-accent/12 text-accent font-medium" : "text-fg-muted hover:bg-bg-elevated"}`}
              >
                <Icon size={16} />{t(s.key)}
              </button>
            );
          })}
        </Card>

        <Card>
          {active === "businessHours" && (
            <>
              <CardHeader title={t("settings.businessHours")} />
              <WorkingHoursEditor />
            </>
          )}

          {active === "appearance" && (
            <div className="space-y-6">
              <div>
                <CardHeader title={t("common.theme")} />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {(Object.keys(THEME_META) as ThemeName[]).map((th) => (
                    <button
                      key={th}
                      onClick={() => setTheme(th)}
                      className={`rounded-win border p-3 text-start transition-colors ${theme === th ? "border-accent ring-1 ring-accent" : "border-border hover:border-accent/40"}`}
                    >
                      <span className="h-5 w-5 rounded-full inline-block mb-2 border border-border" style={{ backgroundColor: THEME_META[th].swatch }} />
                      <p className="text-xs font-medium">{THEME_META[th].label}</p>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <CardHeader title={t("common.language")} />
                <div className="flex gap-2 flex-wrap">
                  {(Object.keys(LOCALE_META) as Locale[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLocale(l)}
                      className={`rounded-win border px-3 py-2 text-sm ${locale === l ? "border-accent text-accent bg-accent/8" : "border-border text-fg-muted hover:bg-bg-elevated"}`}
                    >
                      {LOCALE_META[l].flag} {LOCALE_META[l].label} <span className="text-[10px] text-fg-subtle">({LOCALE_META[l].dir.toUpperCase()})</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <CardHeader title={t("settings.density")} />
                <div className="flex gap-2">
                  {(["comfortable", "compact"] as Density[]).map((d) => (
                    <button
                      key={d}
                      onClick={() => setDensity(d)}
                      className={`rounded-win border px-3 py-2 text-sm ${density === d ? "border-accent text-accent bg-accent/8" : "border-border text-fg-muted hover:bg-bg-elevated"}`}
                    >
                      {t(`settings.${d}`)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === "shortcuts" && (
            <>
              <CardHeader title={t("settings.shortcuts")} />
              <div className="divide-y divide-border-subtle">
                {SHORTCUTS.map((s) => (
                  <div key={s.keys} className="flex items-center justify-between py-2 text-sm">
                    <span className="text-fg-muted">{s.action}</span>
                    <kbd className="rounded border border-border bg-bg-elevated px-2 py-0.5 text-xs">{s.keys}</kbd>
                  </div>
                ))}
              </div>
            </>
          )}

          {!["businessHours", "appearance", "shortcuts"].includes(active) && (
            <>
              <CardHeader title={t(SECTIONS.find((s) => s.id === active)!.key)} />
              <p className="text-sm text-fg-subtle">This section is wired to the same settings API as the rest of HYPERION — connect it to your backend&apos;s <code className="text-xs">/api/v1/settings/{active}</code> endpoint.</p>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
