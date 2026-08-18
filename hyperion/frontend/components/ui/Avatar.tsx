import React from "react";
import clsx from "clsx";
import type { HyperionUser } from "@/lib/types/domain";

export function Avatar({ user, size = 28 }: { user: Pick<HyperionUser, "initials" | "avatarColor" | "online"> | null | undefined; size?: number }) {
  if (!user) {
    return (
      <div
        className="rounded-full bg-bg-elevated border border-border flex items-center justify-center text-fg-subtle text-[11px]"
        style={{ width: size, height: size }}
      >
        —
      </div>
    );
  }
  return (
    <div className="relative inline-flex" style={{ width: size, height: size }}>
      <div
        className="rounded-full flex items-center justify-center text-white font-semibold"
        style={{ width: size, height: size, backgroundColor: user.avatarColor, fontSize: size * 0.38 }}
      >
        {user.initials}
      </div>
      {user.online && (
        <span
          className="absolute -bottom-0.5 -right-0.5 rounded-full bg-success border-2"
          style={{ width: size * 0.32, height: size * 0.32, borderColor: "var(--hy-bg-card)" }}
        />
      )}
    </div>
  );
}
