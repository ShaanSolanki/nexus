"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FileText, Sparkles, BarChart3,
  GitBranch, Bell, Clock, Settings, ChevronsLeft, ChevronsRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const NAV = [
  {
    group: "Workspace",
    items: [
      { href: "/dashboard",     icon: LayoutDashboard, label: "Overview" },
      { href: "/documents",     icon: FileText,         label: "Documents" },
      { href: "/extractions",   icon: Sparkles,         label: "Extractions" },
      { href: "/reports",       icon: BarChart3,        label: "Reports" },
    ],
  },
  {
    group: "Automation",
    items: [
      { href: "/workflows",     icon: GitBranch, label: "Workflows" },
      { href: "/notifications", icon: Bell,      label: "Notifications" },
      { href: "/jobs",          icon: Clock,     label: "Jobs" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      style={{ borderRight: "1px solid var(--hairline)", background: "var(--paper-dim)" }}
      className={cn("flex flex-col transition-all duration-200 flex-shrink-0", collapsed ? "w-[52px]" : "w-[220px]")}
    >
      {/* Logo */}
      <div
        style={{ borderBottom: "1px solid var(--hairline)", height: "52px" }}
        className={cn("flex items-center flex-shrink-0", collapsed ? "justify-center" : "px-4 gap-2.5")}
      >
        <div
          style={{ background: "var(--ink)", width: 24, height: 24, borderRadius: 4 }}
          className="flex items-center justify-center flex-shrink-0"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M2 10 L6 2 L10 10" stroke="var(--paper)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3.5 7.5 H8.5" stroke="var(--paper)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        {!collapsed && (
          <span className="type-mono" style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.1em", color: "var(--ink)" }}>
            NEXUS
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {NAV.map(({ group, items }) => (
          <div key={group} className="mb-4">
            {!collapsed && (
              <p className="type-label px-2 mb-1.5">{group}</p>
            )}
            <ul className="flex flex-col gap-0.5">
              {items.map(({ href, icon: Icon, label }) => {
                const active = pathname === href || pathname.startsWith(href + "/");
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      title={collapsed ? label : undefined}
                      style={{
                        color: active ? "var(--ink)" : "var(--muted)",
                        background: active ? "var(--overlay)" : "transparent",
                        borderLeft: active ? "2px solid var(--accent)" : "2px solid transparent",
                      }}
                      className={cn(
                        "flex items-center gap-2.5 h-[34px] px-2 text-[13px] font-medium transition-colors duration-75 rounded-[4px]",
                        "hover:bg-[var(--overlay)] hover:text-[var(--ink)]",
                        collapsed && "justify-center"
                      )}
                    >
                      <Icon size={14} className="flex-shrink-0" />
                      {!collapsed && <span>{label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div style={{ borderTop: "1px solid var(--hairline)" }} className="p-2 flex flex-col gap-0.5">
        <Link
          href="/settings"
          title={collapsed ? "Settings" : undefined}
          style={{ color: pathname.startsWith("/settings") ? "var(--ink)" : "var(--muted)" }}
          className={cn(
            "flex items-center gap-2.5 h-[34px] px-2 text-[13px] font-medium rounded-[4px]",
            "hover:bg-[var(--overlay)] hover:text-[var(--ink)] transition-colors duration-75",
            collapsed && "justify-center"
          )}
        >
          <Settings size={14} className="flex-shrink-0" />
          {!collapsed && <span>Settings</span>}
        </Link>

        <button
          onClick={() => setCollapsed(c => !c)}
          style={{ color: "var(--ghost)" }}
          className={cn(
            "flex items-center gap-2.5 h-[34px] px-2 text-[13px] rounded-[4px] w-full",
            "hover:bg-[var(--overlay)] hover:text-[var(--muted)] transition-colors duration-75",
            collapsed && "justify-center"
          )}
        >
          {collapsed ? <ChevronsRight size={13} /> : <><ChevronsLeft size={13} /><span>Collapse</span></>}
        </button>
      </div>
    </aside>
  );
}
