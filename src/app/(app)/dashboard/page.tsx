import { FileText, Target, BarChart3, AlertTriangle } from "lucide-react";
import { StatCard }    from "@/components/dashboard/stat-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { DocsProcessedChart, AccuracyTrendChart } from "@/components/dashboard/docs-chart";

export default function DashboardPage() {
  return (
    <div className="p-6 max-w-[1320px] mx-auto space-y-5">
      <div className="mb-2">
        <p className="type-label mb-1.5">Thursday, June 5 2026</p>
        <h1 className="type-display">Overview</h1>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard label="Total Documents"   value="247"   delta="12 today"       deltaUp   icon={FileText} />
        <StatCard label="Avg. Accuracy"     value="94.2%" delta="1.8% this week" deltaUp   icon={Target} />
        <StatCard label="Reports Generated" value="38"    sub="this month"                 icon={BarChart3} />
        <StatCard label="Pending Review"    value="12"    sub="needs attention"  attention  icon={AlertTriangle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        <div className="lg:col-span-3"><ActivityFeed /></div>
        <div className="lg:col-span-2"><QuickActions /></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <DocsProcessedChart />
        <AccuracyTrendChart />
      </div>
    </div>
  );
}

