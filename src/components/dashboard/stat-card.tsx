import { TrendingUp, TrendingDown, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaUp?: boolean;
  sub?: string;
  icon: LucideIcon;
  attention?: boolean;
}

export function StatCard({ label, value, delta, deltaUp, sub, icon: Icon, attention }: StatCardProps) {
  return (
    <div
      style={{ background: "var(--surface)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }}
      className="p-5"
    >
      <div className="flex items-start justify-between mb-4">
        <span className="type-label">{label}</span>
        <div
          style={{
            background: attention ? "var(--warning-bg)" : "var(--overlay)",
            color: attention ? "var(--warning)" : "var(--muted)",
            borderRadius: "var(--radius-sm)",
            width: 28, height: 28,
          }}
          className="flex items-center justify-center flex-shrink-0"
        >
          <Icon size={13} />
        </div>
      </div>

      <p
        style={{ fontFamily: "var(--font-mono)", fontSize: 26, fontWeight: 500, letterSpacing: "-0.025em", color: "var(--ink)", lineHeight: 1 }}
        className="mb-2.5"
      >
        {value}
      </p>

      <div className="flex items-center gap-2 flex-wrap">
        {delta && (
          <span
            style={{ color: deltaUp ? "var(--success)" : "var(--error)", fontSize: 11.5 }}
            className={cn("inline-flex items-center gap-0.5 font-medium")}
          >
            {deltaUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {delta}
          </span>
        )}
        {sub && <span style={{ color: "var(--ghost)", fontSize: 11.5 }}>{sub}</span>}
      </div>
    </div>
  );
}
