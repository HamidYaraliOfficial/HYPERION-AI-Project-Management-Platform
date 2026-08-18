"use client";
import React from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg" | "icon";

export function Button({
  variant = "secondary",
  size = "md",
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button
      className={clsx(
        "hy-focus-ring inline-flex items-center justify-center gap-2 rounded-win font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none select-none",
        size === "sm" && "h-7 px-2.5 text-xs",
        size === "md" && "h-9 px-3.5 text-sm",
        size === "lg" && "h-11 px-5 text-sm",
        size === "icon" && "h-9 w-9",
        variant === "primary" && "bg-accent text-accent-fg hover:bg-accent-hover shadow-win",
        variant === "secondary" && "bg-bg-card border border-border text-fg hover:bg-bg-elevated",
        variant === "ghost" && "text-fg-muted hover:bg-bg-elevated hover:text-fg",
        variant === "danger" && "bg-danger/10 text-danger hover:bg-danger/20 border border-danger/30",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
