"use client";

import { useState } from "react";
import { FileText, Upload, Search, Trash2, Download, Eye, Sparkles, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge, Badge, type DocumentStatus } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatBytes, formatRelativeTime, cn } from "@/lib/utils";

interface Doc {
  id: string; filename: string; vendor?: string;
  type: "invoice" | "purchase_order" | "receipt" | "contract";
  status: DocumentStatus; size: number; uploadedAt: Date; confidence?: number;
}

const DOCS: Doc[] = [
  { id:"1", filename:"Invoice_ACME_June_2026.pdf",   vendor:"ACME Corp",          type:"invoice",        status:"extracted",  size:1245000, uploadedAt:new Date(Date.now()-5*60000),       confidence:0.96 },
  { id:"2", filename:"PO_TechHub_00891.pdf",          vendor:"TechHub",            type:"purchase_order", status:"processing", size:890000,  uploadedAt:new Date(Date.now()-12*60000) },
  { id:"3", filename:"Receipt_Office_Q2.jpg",         vendor:"Office Depot",       type:"receipt",        status:"review",     size:320000,  uploadedAt:new Date(Date.now()-58*60000),      confidence:0.71 },
  { id:"4", filename:"Contract_NDA_Vendor_B.pdf",                                  type:"contract",       status:"failed",     size:2100000, uploadedAt:new Date(Date.now()-90*60000) },
  { id:"5", filename:"Invoice_GlobalSupply_May.pdf",  vendor:"Global Supply",      type:"invoice",        status:"approved",   size:780000,  uploadedAt:new Date(Date.now()-2*3600000),     confidence:0.99 },
  { id:"6", filename:"PO_DevParts_2026_044.pdf",      vendor:"DevParts Ltd",       type:"purchase_order", status:"uploaded",   size:450000,  uploadedAt:new Date(Date.now()-3*3600000) },
  { id:"7", filename:"Invoice_CloudServices_Jun.pdf", vendor:"Cloud Services Inc", type:"invoice",        status:"extracted",  size:610000,  uploadedAt:new Date(Date.now()-5*3600000),     confidence:0.93 },
  { id:"8", filename:"Receipt_Amazon_Business.pdf",   vendor:"Amazon Business",    type:"receipt",        status:"approved",   size:240000,  uploadedAt:new Date(Date.now()-24*3600000),    confidence:0.97 },
];

const TYPE_LABEL = { invoice:"Invoice", purchase_order:"PO", receipt:"Receipt", contract:"Contract" };

function Meter({ v }: { v: number }) {
  const pct = Math.round(v * 100);
  const c = pct >= 85 ? "var(--success)" : pct >= 70 ? "var(--warning)" : "var(--error)";
  return (
    <div className="flex items-center gap-2">
      <div style={{ background:"var(--hairline)", height:3, width:52, borderRadius:2, overflow:"hidden" }}>
        <div style={{ background:c, width:`${pct}%`, height:"100%" }} />
      </div>
      <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:c }}>{pct}%</span>
    </div>
  );
}

export default function DocumentsPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");

  const filtered = DOCS.filter(d =>
    d.filename.toLowerCase().includes(search.toLowerCase()) ||
    d.vendor?.toLowerCase().includes(search.toLowerCase())
  );

  const toggle = (id: string) => setSelected(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s; });
  const toggleAll = () => setSelected(selected.size === filtered.length ? new Set() : new Set(filtered.map(d => d.id)));

  const TH = "type-label text-left px-0";
  const COL = "40px 1fr 88px 140px 80px 120px 96px";

  return (
    <div className="p-6 max-w-[1320px] mx-auto space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="type-label mb-1.5">Workspace</p>
          <h1 className="type-display">Documents</h1>
          <p style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>
            {DOCS.length} total · {DOCS.filter(d=>d.status==="review").length} need review
          </p>
        </div>
        <Button variant="primary" icon={<Upload size={13} />}>Upload</Button>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-2.5">
        <Input prefixIcon={<Search size={12} />} placeholder="Search documents…" value={search} onChange={e => setSearch(e.target.value)} className="max-w-[240px]" />
        {selected.size > 0 && (
          <div style={{ borderLeft:"1px solid var(--hairline)", paddingLeft:12 }} className="flex items-center gap-2 ml-1">
            <span style={{ fontSize:12, color:"var(--muted)" }}>{selected.size} selected</span>
            <Button variant="ghost" size="sm" icon={<Download size={12} />}>Export</Button>
            <Button variant="destructive" size="sm" icon={<Trash2 size={12} />}>Delete</Button>
          </div>
        )}
      </div>

      {/* Table */}
      <div style={{ background:"var(--surface)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-md)", overflow:"hidden" }}>
        {/* Header */}
        <div
          style={{ background:"var(--paper-dim)", borderBottom:"1px solid var(--hairline)", display:"grid", gridTemplateColumns:COL, gap:16, padding:"8px 20px", alignItems:"center" }}
        >
          <input type="checkbox" checked={selected.size===filtered.length && filtered.length>0} onChange={toggleAll}
            style={{ width:14, height:14, accentColor:"var(--ink)", cursor:"pointer" }} />
          {["File","Type","Status","Size","Accuracy","Uploaded"].map(h => (
            <span key={h} className={TH}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center py-14 text-center">
            <FileText size={28} style={{ color:"var(--ghost)", marginBottom:10 }} />
            <p style={{ fontSize:13, fontWeight:500, color:"var(--body)" }}>No documents</p>
            <p style={{ fontSize:12, color:"var(--muted)", marginTop:3 }}>Upload your first invoice to get started</p>
          </div>
        ) : (
          <ul>
            {filtered.map((doc, i) => (
              <li
                key={doc.id}
                style={{
                  display:"grid", gridTemplateColumns:COL, gap:16, padding:"10px 20px", alignItems:"center",
                  background: selected.has(doc.id) ? "var(--accent-muted)" : "transparent",
                  borderBottom: i < filtered.length-1 ? "1px solid var(--hairline)" : "none",
                }}
                className={cn("hover:bg-[var(--overlay)] transition-colors duration-75 group")}
              >
                <input type="checkbox" checked={selected.has(doc.id)} onChange={() => toggle(doc.id)}
                  style={{ width:14, height:14, accentColor:"var(--ink)", cursor:"pointer" }} />
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText size={13} style={{ color:"var(--ghost)", flexShrink:0 }} />
                  <div className="min-w-0">
                    <p style={{ fontSize:13, fontWeight:500, color:"var(--ink)" }} className="truncate">{doc.filename}</p>
                    {doc.vendor && <p style={{ fontSize:11, color:"var(--muted)" }} className="truncate">{doc.vendor}</p>}
                  </div>
                </div>
                <Badge color={doc.type==="invoice"?"accent":doc.type==="purchase_order"?"muted":"success"}>
                  {TYPE_LABEL[doc.type]}
                </Badge>
                <StatusBadge status={doc.status} />
                <span style={{ fontFamily:"var(--font-mono)", fontSize:11.5, color:"var(--muted)" }}>{formatBytes(doc.size)}</span>
                <div>{doc.confidence !== undefined ? <Meter v={doc.confidence} /> : <span style={{ color:"var(--ghost)", fontSize:12 }}>—</span>}</div>
                <div className="flex items-center justify-between">
                  <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--ghost)" }}>{formatRelativeTime(doc.uploadedAt)}</span>
                  <div className="hidden group-hover:flex items-center gap-0.5">
                    {([{ icon:Eye, title:"Preview" }, { icon:Sparkles, title:"Extract" }, { icon:MoreHorizontal, title:"More" }]).map(({ icon:Ic, title }) => (
                      <button key={title} title={title}
                        style={{ borderRadius:"var(--radius-xs)" }}
                        className="h-6 w-6 flex items-center justify-center text-[var(--ghost)] hover:text-[var(--ink)] hover:bg-[var(--overlay)] transition-colors">
                        <Ic size={12} />
                      </button>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        <div style={{ borderTop:"1px solid var(--hairline)", background:"var(--paper-dim)", padding:"8px 20px" }} className="flex items-center justify-between">
          <span style={{ fontSize:12, color:"var(--muted)" }}>Showing {filtered.length} of {DOCS.length}</span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" disabled>Prev</Button>
            <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--ghost)" }}>1 / 1</span>
            <Button variant="ghost" size="sm" disabled>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
