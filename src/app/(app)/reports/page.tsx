"use client";

import { BarChart3, Download, Plus, Eye, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge, Badge } from "@/components/ui/badge";
import { formatRelativeTime } from "@/lib/utils";

const REPORTS = [
  { id:"r1", name:"Monthly Invoice Summary",  scope:"invoice",        docs:48, format:"PDF",  status:"sent" as const,       generatedAt:new Date(Date.now()-2*3600000),         size:"1.2 MB" },
  { id:"r2", name:"Q2 Purchase Order Report", scope:"purchase_order", docs:23, format:"Excel",status:"sent" as const,       generatedAt:new Date(Date.now()-24*3600000),        size:"840 KB" },
  { id:"r3", name:"Receipts — May 2026",       scope:"receipt",        docs:31, format:"CSV",  status:"approved" as const,   generatedAt:new Date(Date.now()-3*24*3600000),      size:"120 KB" },
  { id:"r4", name:"All Documents — Week 22",   scope:"all",            docs:67, format:"PDF",  status:"processing" as const, generatedAt:new Date(Date.now()-30*60000),          size:"—" },
];

export default function ReportsPage() {
  return (
    <div className="p-6 max-w-[1320px] mx-auto space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="type-label mb-1.5">Workspace</p>
          <h1 className="type-display">Reports</h1>
          <p style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>{REPORTS.length} reports this month</p>
        </div>
        <Button variant="primary" icon={<Plus size={13} />}>Generate</Button>
      </div>

      {/* Table view — more professional than cards */}
      <div style={{ background:"var(--surface)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-md)", overflow:"hidden" }}>
        <div style={{ background:"var(--paper-dim)", borderBottom:"1px solid var(--hairline)", display:"grid", gridTemplateColumns:"1fr 80px 60px 80px 120px 130px", gap:16, padding:"8px 20px", alignItems:"center" }}>
          {["Report","Scope","Docs","Format","Status","Generated"].map(h => (
            <span key={h} className="type-label">{h}</span>
          ))}
        </div>
        <ul>
          {REPORTS.map((r, i) => (
            <li
              key={r.id}
              style={{ display:"grid", gridTemplateColumns:"1fr 80px 60px 80px 120px 130px", gap:16, padding:"12px 20px", alignItems:"center", borderBottom: i<REPORTS.length-1?"1px solid var(--hairline)":"none" }}
              className="hover:bg-[var(--overlay)] transition-colors duration-75 group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div style={{ background:"var(--overlay)", borderRadius:"var(--radius-sm)", width:28, height:28, color:"var(--muted)" }} className="flex items-center justify-center flex-shrink-0">
                  <BarChart3 size={13} />
                </div>
                <p style={{ fontSize:13, fontWeight:500, color:"var(--ink)" }} className="truncate">{r.name}</p>
              </div>
              <Badge color={r.scope==="invoice"?"accent":r.scope==="purchase_order"?"muted":"success"}>
                {r.scope==="purchase_order"?"PO":r.scope==="all"?"All":r.scope.slice(0,4)}
              </Badge>
              <span style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"var(--muted)" }}>{r.docs}</span>
              <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--ghost)", background:"var(--overlay)", borderRadius:"var(--radius-xs)", padding:"2px 6px", width:"fit-content" }}>{r.format}</span>
              <StatusBadge status={r.status} />
              <div className="flex items-center gap-2">
                <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--ghost)" }}>{formatRelativeTime(r.generatedAt)}</span>
                <div className="hidden group-hover:flex items-center gap-0.5 ml-auto">
                  <button title="Preview" style={{ borderRadius:"var(--radius-xs)" }} className="h-6 w-6 flex items-center justify-center text-[var(--ghost)] hover:text-[var(--ink)] hover:bg-[var(--overlay)] transition-colors"><Eye size={12}/></button>
                  {r.status !== "processing" && (
                    <button title="Download" style={{ borderRadius:"var(--radius-xs)" }} className="h-6 w-6 flex items-center justify-center text-[var(--ghost)] hover:text-[var(--ink)] hover:bg-[var(--overlay)] transition-colors"><Download size={12}/></button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Schedule report CTA */}
      <button
        style={{ border:"1px dashed var(--hairline)", borderRadius:"var(--radius-md)", background:"transparent", width:"100%", padding:"20px", display:"flex", alignItems:"center", justifyContent:"center", gap:10, cursor:"pointer" }}
        className="hover:bg-[var(--overlay)] hover:border-[var(--ghost)] transition-colors duration-100 group"
      >
        <Calendar size={14} style={{ color:"var(--ghost)" }} className="group-hover:text-[var(--muted)]" />
        <span style={{ fontSize:13, fontWeight:500, color:"var(--ghost)" }} className="group-hover:text-[var(--body)]">Schedule a recurring report</span>
      </button>
    </div>
  );
}
