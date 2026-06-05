"use client";

import { Search, Bell } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { getInitials } from "@/lib/utils";

const USER_NAME = "Alex Chen";

export function Topbar() {
  return (
    <header
      style={{ borderBottom: "1px solid var(--hairline)", background: "var(--paper-dim)", height: "52px" }}
      className="flex items-center gap-3 px-4 flex-shrink-0"
    >
      {/* Search */}
      <div
        style={{
          border: "1px solid var(--hairline)",
          background: "var(--surface)",
          borderRadius: "var(--radius-sm)",
          height: 32,
        }}
        className="flex items-center gap-2 px-3 cursor-text flex-1 max-w-[280px] hover:border-[var(--ghost)] transition-colors duration-100"
      >
        <Search size={12} style={{ color: "var(--ghost)" }} />
        <span style={{ fontSize: 12.5, color: "var(--ghost)" }} className="flex-1">
          Search…
        </span>
        <kbd
          style={{
            fontSize: 10,
            color: "var(--ghost)",
            background: "var(--overlay)",
            border: "1px solid var(--hairline)",
            borderRadius: 3,
            padding: "1px 5px",
            fontFamily: "var(--font-mono)",
          }}
        >
          ⌘K
        </kbd>
      </div>

      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-1">
        <ThemeToggle />

        <button
          aria-label="Notifications"
          style={{ color: "var(--muted)", borderRadius: "var(--radius-sm)" }}
          className="relative h-8 w-8 flex items-center justify-center hover:bg-[var(--overlay)] hover:text-[var(--ink)] transition-colors duration-75"
        >
          <Bell size={14} />
          <span
            style={{ background: "var(--accent)", top: 8, right: 8 }}
            className="absolute h-1.5 w-1.5 rounded-full"
          />
        </button>

        <button
          aria-label="User menu"
          style={{
            background: "var(--ink)",
            color: "var(--paper)",
            borderRadius: "50%",
            width: 28,
            height: 28,
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: "0.05em",
          }}
          className="flex items-center justify-center flex-shrink-0 hover:opacity-80 transition-opacity duration-75"
        >
          {getInitials(USER_NAME)}
        </button>
      </div>
    </header>
  );
}
