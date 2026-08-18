import React from "react";

export function EmptyState({ icon, title, subtitle }: { icon: React.ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      <div className="mb-3 text-fg-subtle">{icon}</div>
      <p className="text-sm font-medium text-fg">{title}</p>
      {subtitle && <p className="text-xs text-fg-subtle mt-1 max-w-xs">{subtitle}</p>}
    </div>
  );
}
