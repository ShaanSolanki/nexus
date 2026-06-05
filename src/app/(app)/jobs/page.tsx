"use client";

import { RefreshCw, X, ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge, Badge, type DocumentStatus } from "@/components/ui/badge";
import { formatRelativeTime, cn } from "@/lib/utils";

interface Job { id:string; type:"extract"|"report"|"notify"; document:string; status:DocumentStatus; startedAt:Date; durationMs?:number; progress?:number; }

const JOBS: Job[] = [
  { id:"job_x9f2k", type:"extract", document:"PO_TechHub_00891.pdf",      status:"processing", startedAt:new Date(Date.now()-45000),      progress:68 },
  { id:"job_m3p1q", type:"extract", document:"Invoice_ACME_June_2026.pdf", status:"extracted",  startedAt:new Date(Date.now()-5*60000),    durationMs:4200 },
  { id:"job_r8t4n", type:"report",  document:"Monthly Invoice Summary",    status:"processing", startedAt:new Date(Date.now()-2*60000),    progress:32 },
  { id:"job_k7w0c", type:"notify",  document:"Finance team alert",         status:"sent",       startedAt:new Date(Date.now()-6*60000),    durationMs:1100 },
  { id:"job_v2b5a", type:"extract", document:"Contract_NDA_Draft.pdf",     status:"failed",     startedAt:new Date(Date.now()-90*60000),   durationMs:8900 },
  { id:"job_h1z9m", type:"extract", document:"Receipt_Office_Q2.jpg",      status:"review",     startedAt:new Date(Date.now()-58*60000),   durationMs:3600 },
  { id:"job_d6n3p", type:"report",  document:"Q2 PO Summary",              status:"queued",     startedAt:new Date(Date.now()-10*60000) },
];

const COL = "130px 72px 1fr 140px 120px 88px 72px";

export default function JobsPage() {
  const running = JOBS.filter(j=>j.status==="processing").length;
  const queued  = JOBS.filter(j=>j.status==="queued").length;

  return (
    <div className="p-6 max-w-[1320px] mx-auto space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="type-label mb-1.5">Automation</p>
          <h1 className="type-display">Job Queue</h1>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginTop:4 }}>
            <span className="anim-pulse" style={{ width:6, height:6, borderRadius:"50%", background:"var(--success)", display:"inline-block" }} />
            <p style={{ fontSize:12, color:"var(--muted)" }}>{running} running · {queued} queued · live</p>
          </div>
        </div>
        <Button variant="secondary" size="md" icon={<RefreshCw size={12} />}>Refresh</Button>
      </div>

      <div style={{ background:"var(--surface)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-md)", overflow:"hidden" }}>
        <div style={{ background:"var(--paper-dim)", borderBottom:"1px solid var(--hairline)", display:"grid", gridTemplateColumns:COL, gap:16, padding:"8px 20px", alignItems:"center" }}>
          {["Job ID","Type","Document","Status","Progress","Started",""].map((h,i) => (
            <span key={i} className="type-label">{h}</span>
          ))}
        </div>

        <ul>
          {JOBS.map((job, i) => (
            <li
              key={job.id}
              style={{ display:"grid", gridTemplateColumns:COL, gap:16, padding:"10px 20px", alignItems:"center", borderBottom: i<JOBS.length-1?"1px solid var(--hairline)":"none" }}
              className="hover:bg-[var(--overlay)] transition-colors duration-75"
            >
              <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--ghost)" }}>{job.id}</span>
              <Badge color={job.type==="extract"?"accent":job.type==="report"?"muted":"success"} className="w-fit capitalize">{job.type}</Badge>
              <span style={{ fontSize:13, color:"var(--body)" }} className="truncate">{job.document}</span>
              <StatusBadge status={job.status} />
              <div>
                {job.progress !== undefined ? (
                  <div className="flex items-center gap-2">
                    <div style={{ background:"var(--hairline)", height:3, width:48, borderRadius:2, overflow:"hidden" }}>
                      <div style={{ background:"var(--ink)", width:`${job.progress}%`, height:"100%" }} />
                    </div>
                    <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--muted)" }}>{job.progress}%</span>
                  </div>
                ) : job.durationMs ? (
                  <div className="flex items-center gap-1" style={{ color:"var(--ghost)" }}>
                    <Clock size={11} />
                    <span style={{ fontFamily:"var(--font-mono)", fontSize:11 }}>{(job.durationMs/1000).toFixed(1)}s</span>
                  </div>
                ) : (
                  <span style={{ fontSize:12, color:"var(--ghost)" }}>—</span>
                )}
              </div>
              <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--ghost)" }}>{formatRelativeTime(job.startedAt)}</span>
              <div className="flex items-center gap-0.5 justify-end">
                {job.status==="failed" && (
                  <button style={{ borderRadius:"var(--radius-xs)" }} className="h-6 w-6 flex items-center justify-center text-[var(--warning)] hover:bg-[var(--warning-bg)] transition-colors" title="Retry"><RefreshCw size={11}/></button>
                )}
                {job.status==="queued" && (
                  <button style={{ borderRadius:"var(--radius-xs)" }} className="h-6 w-6 flex items-center justify-center text-[var(--error)] hover:bg-[var(--error-bg)] transition-colors" title="Cancel"><X size={11}/></button>
                )}
                <button style={{ borderRadius:"var(--radius-xs)" }} className="h-6 w-6 flex items-center justify-center text-[var(--ghost)] hover:text-[var(--body)] hover:bg-[var(--overlay)] transition-colors"><ChevronRight size={12}/></button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
