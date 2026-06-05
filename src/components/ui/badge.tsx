import * as React from "react";
import { cn } from "@/lib/utils";

export type StatusColor = "success" | "warning" | "error" | "muted" | "accent";

const colorMap: Record<StatusColor, React.CSSProperties> = {
  success: { background: "var(--success-bg)", color: "var(--success)" },
  warning: { background: "var(--warning-bg)", color: "var(--warning)" },
  error:   { background: "var(--error-bg)",   color: "var(--error)" },
  muted:   { background: "var(--overlay)",    color: "var(--muted)" },
  accent:  { background: "var(--accent-muted)", color: "var(--accent)" },
};

export type DocumentStatus =
  | "uploaded" | "queued" | "processing" | "extracted"
  | "review" | "approved" | "failed" | "scheduled" | "sent" | "cancelled";

const statusMap: Record<DocumentStatus, { label: string; color: StatusColor; pulse?: boolean }> = {
  uploaded:   { label: "Uploaded",      color: "muted" },
  queued:     { label: "Queued",        color: "muted" },
  processing: { label: "Processing",    color: "warning", pulse: true },
  extracted:  { label: "Extracted",     color: "success" },
  review:     { label: "Needs Review",  color: "warning", pulse: true },
  approved:   { label: "Approved",      color: "success" },
  failed:     { label: "Failed",        color: "error" },
  scheduled:  { label: "Scheduled",     color: "muted" },
  sent:       { label: "Sent",          color: "success" },
  cancelled:  { label: "Cancelled",     color: "muted" },
};

export function StatusBadge({ status, className }: { status: DocumentStatus; className?: string }) {
  const cfg = statusMap[status];
  return (
    <span
      style={{ ...colorMap[cfg.color], borderRadius: "var(--radius-xs)", padding: "2px 8px" }}
      className={cn("inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide", className)}
    >
      <span
        style={{ background: "currentColor" }}
        className={cn("h-1.5 w-1.5 rounded-full flex-shrink-0", cfg.pulse && "anim-pulse")}
      />
      {cfg.label}
    </span>
  );
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: StatusColor;
}

export function Badge({ color = "muted", className, style, children, ...props }: BadgeProps) {
  return (
    <span
      style={{ ...colorMap[color], borderRadius: "var(--radius-xs)", padding: "2px 7px", ...style }}
      className={cn("inline-flex items-center text-[11px] font-semibold tracking-wide", className)}
      {...props}
    >
      {children}
    </span>
  );
}
