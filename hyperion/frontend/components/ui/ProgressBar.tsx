import React from "react";

export function ProgressBar({ value, color = "var(--hy-accent)" }: { value: number; color?: string }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-bg-elevated overflow-hidden">
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%`, backgroundColor: color }}
      />
    </div>
  );
}
