"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge, Badge, type DocumentStatus } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { formatRelativeTime, cn } from "@/lib/utils";

interface Extraction {
  id: string; documentName: string; vendor: string;
  type: "invoice" | "purchase_order" | "receipt";
  amount: string; date: string; confidence: number; status: DocumentStatus; extractedAt: Date;
}

const DATA: Extraction[] = [
  { id:"e1", documentName:"Invoice_ACME_June_2026.pdf",   vendor:"ACME Corp",          type:"invoice",        amount:"$12,450.00", date:"2026-06-01", confidence:0.96, status:"approved",  extractedAt:new Date(Date.now()-5*60000) },
  { id:"e2", documentName:"Receipt_Office_Q2.jpg",         vendor:"Office Depot",       type:"receipt",        amount:"$234.80",    date:"2026-05-28", confidence:0.71, status:"review",    extractedAt:new Date(Date.now()-58*60000) },
  { id:"e3", documentName:"Invoice_GlobalSupply_May.pdf",  vendor:"Global Supply",      type:"invoice",        amount:"$8,900.00",  date:"2026-05-15", confidence:0.99, status:"approved",  extractedAt:new Date(Date.now()-2*3600000) },
  { id:"e4", documentName:"PO_DevParts_2026_044.pdf",      vendor:"DevParts Ltd",       type:"purchase_order", amount:"$4,350.00",  date:"2026-06-03", confidence:0.88, status:"extracted", extractedAt:new Date(Date.now()-4*3600000) },
  { id:"e5", documentName:"Invoice_CloudServices_Jun.pdf", vendor:"Cloud Services Inc", type:"invoice",        amount:"$2,199.00",  date:"2026-06-04", confidence:0.93, status:"extracted", extractedAt:new Date(Date.now()-5*3600000) },
  { id:"e6", documentName:"Receipt_Amazon_Business.pdf",   vendor:"Amazon Business",    type:"receipt",        amount:"$1,820.45",  date:"2026-05-30", confidence:0.97, status:"approved",  extractedAt:new Date(Date.now()-24*3600000) },
];

const needsReview = DATA.filter(e => e.status === "review");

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

const COL = "1fr 80px 130px 110px 130px 130px 96px";
const TH  = "type-label";

export default function ExtractionsPage() {
  const [search, setSearch] = useState("");
  const filtered = DATA.filter(e =>
    e.vendor.toLowerCase().includes(search.toLowerCase()) ||
    e.documentName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-[1320px] mx-auto space-y-5">
      <div>
        <p className="type-label mb-1.5">Workspace</p>
        <h1 className="type-display">Extractions</h1>
        <p style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>
          {DATA.length} total · {needsReview.length} need review
        </p>
      </div>

      {needsReview.length > 0 && (
        <div style={{ background:"var(--warning-bg)", border:"1px solid var(--warning)", borderRadius:"var(--radius-md)", padding:"10px 16px" }} className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AlertTriangle size={13} style={{ color:"var(--warning)", flexShrink:0 }} />
            <p style={{ fontSize:13, fontWeight:500, color:"var(--warning)" }}>
              {needsReview.length} extraction{needsReview.length>1?"s":""} need review — confidence below threshold
            </p>
          </div>
          <Button variant="secondary" size="sm">Review</Button>
        </div>
      )}

      <Input prefixIcon={<Search size={12} />} placeholder="Search vendor, document…" value={search} onChange={e => setSearch(e.target.value)} className="max-w-[240px]" />

      <div style={{ background:"var(--surface)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-md)", overflow:"hidden" }}>
        <div style={{ background:"var(--paper-dim)", borderBottom:"1px solid var(--hairline)", display:"grid", gridTemplateColumns:COL, gap:16, padding:"8px 20px", alignItems:"center" }}>
          {["Document","Type","Vendor","Amount","Confidence","Status","Extracted"].map(h => (
            <span key={h} className={TH}>{h}</span>
          ))}
        </div>

        <ul>
          {filtered.map((ex, i) => (
            <li
              key={ex.id}
              style={{
                display:"grid", gridTemplateColumns:COL, gap:16, padding:"10px 20px", alignItems:"center",
                borderBottom: i < filtered.length-1 ? "1px solid var(--hairline)" : "none",
                borderLeft: ex.status==="review" ? "2px solid var(--warning)" : "2px solid transparent",
              }}
              className="hover:bg-[var(--overlay)] transition-colors duration-75 cursor-pointer"
            >
              <div className="min-w-0">
                <p style={{ fontSize:13, fontWeight:500, color:"var(--ink)" }} className="truncate">{ex.documentName}</p>
                <p style={{ fontSize:11, color:"var(--muted)" }}>{ex.date}</p>
              </div>
              <Badge color={ex.type==="invoice"?"accent":ex.type==="purchase_order"?"muted":"success"}>
                {ex.type==="purchase_order"?"PO":ex.type==="invoice"?"Inv":"Rcpt"}
              </Badge>
              <span style={{ fontSize:13, color:"var(--body)" }} className="truncate">{ex.vendor}</span>
              <span style={{ fontFamily:"var(--font-mono)", fontSize:13, fontWeight:500, color:"var(--ink)" }}>{ex.amount}</span>
              <Meter v={ex.confidence} />
              <StatusBadge status={ex.status} />
              <div className="flex items-center gap-2">
                <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--ghost)" }}>{formatRelativeTime(ex.extractedAt)}</span>
                {ex.status==="extracted" && (
                  <button style={{ borderRadius:"var(--radius-xs)" }} className="h-5 w-5 flex items-center justify-center text-[var(--success)] hover:bg-[var(--success-bg)] transition-colors" title="Approve">
                    <CheckCircle size={12} />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
