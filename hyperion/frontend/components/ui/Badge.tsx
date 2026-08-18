import React from "react";
import clsx from "clsx";

const PRIORITY_COLORS: Record<string, string> = {
  URGENT: "bg-danger/15 text-danger",
  HIGH: "bg-warning/15 text-warning",
  MEDIUM: "bg-info/15 text-info",
  LOW: "bg-fg-subtle/15 text-fg-muted"
};

export function Badge({ children, className, color }: { children: React.ReactNode; className?: string; color?: string }) {
  return (
    <span
      className={clsx("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium leading-none", className)}
      style={color ? { backgroundColor: `${color}22`, color } : undefined}
    >
      {children}
    </span>
  );
}

export function PriorityBadge({ priority, label }: { priority: string; label: string }) {
  return <Badge className={PRIORITY_COLORS[priority] || PRIORITY_COLORS.MEDIUM}>{label}</Badge>;
}
