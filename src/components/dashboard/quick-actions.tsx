"use client";

import { Upload, BarChart3, Send, Clock, ArrowUpRight } from "lucide-react";

const ACTIONS = [
  { icon: Upload,   label: "Upload Document",    desc: "Invoice, PO, receipt, contract", href: "/documents" },
  { icon: BarChart3,label: "Generate Report",     desc: "Summarize extracted data",       href: "/reports" },
  { icon: Send,     label: "Send Notification",  desc: "WhatsApp or email dispatch",     href: "/notifications" },
  { icon: Clock,    label: "View Job Queue",     desc: "12 active · 3 queued",           href: "/jobs" },
];

export function QuickActions() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }}>
      <div style={{ borderBottom: "1px solid var(--hairline)", padding: "14px 20px" }}>
        <span className="type-heading">Quick Actions</span>
      </div>
      <ul className="p-2">
        {ACTIONS.map((a) => (
          <li key={a.label}>
            <a
              href={a.href}
              style={{ borderRadius: "var(--radius-sm)" }}
              className="flex items-center gap-3 px-3 py-2.5 group hover:bg-[var(--overlay)] transition-colors duration-75 cursor-pointer"
            >
              <div
                style={{ background: "var(--overlay)", color: "var(--muted)", borderRadius: "var(--radius-sm)", width: 30, height: 30 }}
                className="flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--accent-muted)] group-hover:text-[var(--accent)] transition-colors duration-75"
              >
                <a.icon size={13} />
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }}>{a.label}</p>
                <p style={{ fontSize: 11.5, color: "var(--muted)" }}>{a.desc}</p>
              </div>
              <ArrowUpRight size={13} style={{ color: "var(--ghost)" }} className="flex-shrink-0 group-hover:text-[var(--accent)] transition-colors duration-75" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
