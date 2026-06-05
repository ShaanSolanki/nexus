"use client";

import { FileText, Sparkles, BarChart3, Bell, AlertCircle } from "lucide-react";
import { StatusBadge, type DocumentStatus } from "@/components/ui/badge";
import { formatRelativeTime } from "@/lib/utils";

interface ActivityItem {
  id: string;
  type: "upload" | "extraction" | "report" | "notification" | "error";
  title: string;
  meta: string;
  status: DocumentStatus;
  time: Date;
}

const items: ActivityItem[] = [
  { id: "1", type: "extraction",   title: "Invoice_ACME_June.pdf",     meta: "ACME Corp · $12,450.00",       status: "extracted",  time: new Date(Date.now() - 5 * 60000) },
  { id: "2", type: "upload",       title: "PO_2024_00891.pdf",          meta: "3 pages · 1.2 MB",             status: "processing", time: new Date(Date.now() - 12 * 60000) },
  { id: "3", type: "report",       title: "Monthly Invoice Summary",    meta: "48 documents · June 2026",     status: "sent",       time: new Date(Date.now() - 34 * 60000) },
  { id: "4", type: "extraction",   title: "Receipt_Office_0044.jpg",    meta: "Office Depot · $234.80",       status: "review",     time: new Date(Date.now() - 58 * 60000) },
  { id: "5", type: "error",        title: "Contract_NDA_Draft.pdf",     meta: "Parse error — resubmit",       status: "failed",     time: new Date(Date.now() - 90 * 60000) },
  { id: "6", type: "notification", title: "WhatsApp · +1 (555) 019-28", meta: "Invoice approved notification",status: "sent",       time: new Date(Date.now() - 2 * 3600000) },
  { id: "7", type: "extraction",   title: "Invoice_TechHub_May.pdf",    meta: "TechHub Inc · $8,900.00",      status: "approved",   time: new Date(Date.now() - 3 * 3600000) },
];

const typeIcon: Record<ActivityItem["type"], React.ElementType> = {
  upload: FileText, extraction: Sparkles, report: BarChart3, notification: Bell, error: AlertCircle,
};

export function ActivityFeed() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }}>
      <div
        style={{ borderBottom: "1px solid var(--hairline)", padding: "14px 20px" }}
        className="flex items-center justify-between"
      >
        <span className="type-heading">Recent Activity</span>
        <button style={{ color: "var(--accent)", fontSize: 12, fontWeight: 500 }} className="hover:underline underline-offset-2">
          View all
        </button>
      </div>

      <ul>
        {items.map((item, i) => {
          const Icon = typeIcon[item.type];
          return (
            <li
              key={item.id}
              style={{ borderBottom: i < items.length - 1 ? "1px solid var(--hairline)" : "none", padding: "11px 20px" }}
              className="flex items-center gap-3 hover:bg-[var(--overlay)] transition-colors duration-75 cursor-default"
            >
              <div
                style={{ background: "var(--overlay)", borderRadius: "var(--radius-sm)", width: 26, height: 26, color: "var(--muted)" }}
                className="flex items-center justify-center flex-shrink-0"
              >
                <Icon size={12} />
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ fontSize: 13, fontWeight: 500, color: "var(--ink)" }} className="truncate">{item.title}</p>
                <p style={{ fontSize: 11.5, color: "var(--muted)" }} className="truncate">{item.meta}</p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <StatusBadge status={item.status} />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ghost)", width: 48, textAlign: "right" }}>
                  {formatRelativeTime(item.time)}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
