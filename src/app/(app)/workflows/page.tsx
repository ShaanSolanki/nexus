"use client";

import { Plus, Play, Pause, MoreHorizontal, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime, cn } from "@/lib/utils";

const WFS = [
  { id:"w1", name:"Invoice Auto-Process",    desc:"Extract uploaded invoices and notify finance team",       isActive:true,  trigger:"Invoice uploaded",              actions:["Extract data","Send email to finance@"],          runCount:142, lastRunAt:new Date(Date.now()-5*60000),       lastRunStatus:"success" as const },
  { id:"w2", name:"High-Value PO Alert",     desc:"Send WhatsApp for purchase orders exceeding $5,000",     isActive:true,  trigger:"PO extracted · Amount > $5,000", actions:["Send WhatsApp to manager"],                       runCount:18,  lastRunAt:new Date(Date.now()-3*3600000),      lastRunStatus:"success" as const },
  { id:"w3", name:"Review Queue Notifier",   desc:"Alert ops team when extractions need manual review",     isActive:false, trigger:"Extraction needs review",        actions:["Send email to ops@","Tag document #review"],       runCount:34,  lastRunAt:new Date(Date.now()-2*24*3600000),   lastRunStatus:"partial" as const },
  { id:"w4", name:"Monthly Report Scheduler",desc:"Auto-generate monthly invoice summary for accounting",   isActive:true,  trigger:"Schedule: 1st of month, 9:00",   actions:["Generate PDF report","Send email to accounting@"],  runCount:6,   lastRunAt:new Date(Date.now()-5*24*3600000),   lastRunStatus:"success" as const },
];

const statusColor = { success:"var(--success)", failed:"var(--error)", partial:"var(--warning)" };

export default function WorkflowsPage() {
  return (
    <div className="p-6 max-w-[1320px] mx-auto space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="type-label mb-1.5">Automation</p>
          <h1 className="type-display">Workflows</h1>
          <p style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>
            {WFS.filter(w=>w.isActive).length} active · {WFS.length} total
          </p>
        </div>
        <Button variant="primary" icon={<Plus size={13} />}>New Workflow</Button>
      </div>

      <div className="flex flex-col gap-2.5">
        {WFS.map(wf => (
          <div
            key={wf.id}
            style={{ background:"var(--surface)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-md)", opacity: wf.isActive ? 1 : 0.55 }}
            className="p-5"
          >
            <div className="flex items-start gap-4">
              <div
                style={{ background: wf.isActive ? "var(--ink)" : "var(--overlay)", color: wf.isActive ? "var(--paper)" : "var(--ghost)", borderRadius:"var(--radius-sm)", width:30, height:30 }}
                className="flex items-center justify-center flex-shrink-0 mt-0.5"
              >
                <Zap size={13} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5 mb-1">
                  <h3 style={{ fontSize:14, fontWeight:600, color:"var(--ink)" }}>{wf.name}</h3>
                  <Badge color={wf.isActive?"success":"muted"}>{wf.isActive?"Active":"Paused"}</Badge>
                </div>
                <p style={{ fontSize:12, color:"var(--muted)", marginBottom:12 }}>{wf.desc}</p>

                {/* Flow */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span style={{ background:"var(--overlay)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-sm)", padding:"3px 10px", fontSize:11.5, color:"var(--body)" }}>
                    {wf.trigger}
                  </span>
                  {wf.actions.map((act, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <ArrowRight size={11} style={{ color:"var(--ghost)" }} />
                      <span style={{ background:"var(--accent-muted)", borderRadius:"var(--radius-sm)", padding:"3px 10px", fontSize:11.5, color:"var(--accent)" }}>
                        {act}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats + actions */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <div className="text-right">
                  <p style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--muted)" }}>
                    <span style={{ fontWeight:600, color:"var(--body)" }}>{wf.runCount}</span> runs
                  </p>
                  <p style={{ fontFamily:"var(--font-mono)", fontSize:11, color: statusColor[wf.lastRunStatus] }}>
                    {wf.lastRunStatus} · {formatRelativeTime(wf.lastRunAt)}
                  </p>
                </div>
                <Button variant="ghost" size="icon-sm">{wf.isActive ? <Pause size={13}/> : <Play size={13}/>}</Button>
                <Button variant="ghost" size="icon-sm"><MoreHorizontal size={13}/></Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
