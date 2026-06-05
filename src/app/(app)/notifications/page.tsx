"use client";

import { Bell, Mail, MessageSquare, Plus, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime, cn } from "@/lib/utils";

const LOGS = [
  { id:"n1", channel:"email" as const,    recipient:"finance@company.com",   message:"Invoice from ACME Corp extracted. Total: $12,450.00",        status:"delivered" as const, source:"Invoice Auto-Process", sentAt:new Date(Date.now()-5*60000) },
  { id:"n2", channel:"whatsapp" as const, recipient:"+1 (555) 019-2847",     message:"High-value PO received from TechHub: $4,350.00 — review",    status:"delivered" as const, source:"High-Value PO Alert",  sentAt:new Date(Date.now()-3*3600000) },
  { id:"n3", channel:"email" as const,    recipient:"ops@company.com",        message:"3 extractions need manual review — low confidence detected",  status:"sent" as const,      source:"Manual",               sentAt:new Date(Date.now()-4*3600000) },
  { id:"n4", channel:"email" as const,    recipient:"accounting@company.com", message:"Monthly Invoice Summary report ready for download",           status:"delivered" as const, source:"Monthly Scheduler",    sentAt:new Date(Date.now()-24*3600000) },
  { id:"n5", channel:"whatsapp" as const, recipient:"+1 (555) 017-3391",     message:"Processing failed: Contract_NDA_Draft.pdf — parse error",     status:"failed" as const,    source:"Manual",               sentAt:new Date(Date.now()-90*60000) },
];

const statusIcon = { delivered:CheckCircle, sent:Clock, failed:AlertCircle, bounced:AlertCircle };
const statusColor = { delivered:"var(--success)", sent:"var(--muted)", failed:"var(--error)", bounced:"var(--warning)" };

export default function NotificationsPage() {
  return (
    <div className="p-6 max-w-[1320px] mx-auto space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="type-label mb-1.5">Automation</p>
          <h1 className="type-display">Notifications</h1>
          <p style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>{LOGS.length} sent today</p>
        </div>
        <Button variant="primary" icon={<Plus size={13} />}>Send</Button>
      </div>

      {/* Summary strip */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
        {[
          { icon:Bell,          label:"Sent Today",  value:"23", color:"var(--ink)" },
          { icon:MessageSquare, label:"WhatsApp",    value:"8",  color:"var(--accent)" },
          { icon:Mail,          label:"Email",        value:"15", color:"var(--muted)" },
        ].map(s => (
          <div key={s.label} style={{ background:"var(--surface)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-md)", padding:"16px 20px" }} className="flex items-center gap-3">
            <div style={{ background:"var(--overlay)", borderRadius:"var(--radius-sm)", width:30, height:30, color:s.color }} className="flex items-center justify-center flex-shrink-0">
              <s.icon size={14} />
            </div>
            <div>
              <p style={{ fontFamily:"var(--font-mono)", fontSize:22, fontWeight:500, color:"var(--ink)", lineHeight:1 }}>{s.value}</p>
              <p className="type-label mt-1">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Log */}
      <div style={{ background:"var(--surface)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-md)", overflow:"hidden" }}>
        <div style={{ borderBottom:"1px solid var(--hairline)", padding:"12px 20px" }}>
          <span className="type-heading">Notification Log</span>
        </div>
        <ul>
          {LOGS.map((log, i) => {
            const SIcon = statusIcon[log.status];
            return (
              <li
                key={log.id}
                style={{ display:"flex", alignItems:"flex-start", gap:14, padding:"12px 20px", borderBottom: i<LOGS.length-1?"1px solid var(--hairline)":"none" }}
                className="hover:bg-[var(--overlay)] transition-colors duration-75"
              >
                <div style={{ background: log.channel==="whatsapp"?"var(--success-bg)":"var(--overlay)", color: log.channel==="whatsapp"?"var(--success)":"var(--muted)", borderRadius:"var(--radius-sm)", width:28, height:28, marginTop:1 }} className="flex items-center justify-center flex-shrink-0">
                  {log.channel==="whatsapp" ? <MessageSquare size={12}/> : <Mail size={12}/>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span style={{ fontSize:13, fontWeight:500, color:"var(--ink)" }}>{log.recipient}</span>
                    <Badge color="muted" style={{ fontSize:10 }}>{log.source}</Badge>
                  </div>
                  <p style={{ fontSize:12, color:"var(--muted)" }} className="truncate">{log.message}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="flex items-center gap-1" style={{ color: statusColor[log.status], fontSize:12, fontWeight:500 }}>
                    <SIcon size={12}/>
                    <span className="capitalize">{log.status}</span>
                  </div>
                  <span style={{ fontFamily:"var(--font-mono)", fontSize:11, color:"var(--ghost)", width:48, textAlign:"right" }}>{formatRelativeTime(log.sentAt)}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
