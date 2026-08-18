"use client";
import React from "react";
import clsx from "clsx";

export function Tabs({
  tabs,
  active,
  onChange
}: {
  tabs: { id: string; label: string; icon?: React.ReactNode }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="flex items-center gap-1 border-b border-border">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={clsx(
            "hy-focus-ring relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors",
            active === tab.id ? "text-fg" : "text-fg-subtle hover:text-fg-muted"
          )}
        >
          {tab.icon}
          {tab.label}
          {active === tab.id && (
            <span className="absolute left-2 right-2 -bottom-px h-0.5 rounded-full bg-accent" />
          )}
        </button>
      ))}
    </div>
  );
}
