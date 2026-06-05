"use client";

import { Building2, Users, Link2, Key, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const MEMBERS = [
  { name:"Alex Chen",     email:"alex@company.com",     role:"org_admin", joined:"Jan 2026" },
  { name:"Sara Mitchell", email:"sara@company.com",     role:"operator",  joined:"Feb 2026" },
  { name:"James Park",    email:"james@company.com",    role:"viewer",    joined:"Mar 2026" },
  { name:"Priya Sharma",  email:"priya@company.com",    role:"operator",  joined:"Apr 2026" },
];

const INTEGRATIONS = [
  { name:"Twilio",       desc:"WhatsApp Business API",    connected:true,  icon:"📱" },
  { name:"Resend",       desc:"Transactional email",      connected:true,  icon:"✉️" },
  { name:"Google Drive", desc:"Document import",          connected:false, icon:"📁" },
  { name:"Slack",        desc:"Team notifications",       connected:false, icon:"💬" },
];

const ROLE_LABEL = { org_admin:"Admin", operator:"Operator", viewer:"Viewer" } as const;
const ROLE_COLOR = { org_admin:"accent" as const, operator:"muted" as const, viewer:"muted" as const };

const Section = ({ icon:Icon, title, action, children }: { icon:React.ElementType; title:string; action?:React.ReactNode; children:React.ReactNode }) => (
  <div style={{ background:"var(--surface)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-md)", overflow:"hidden" }}>
    <div style={{ borderBottom:"1px solid var(--hairline)", padding:"12px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
      <div className="flex items-center gap-2.5">
        <Icon size={14} style={{ color:"var(--muted)" }} />
        <span className="type-heading">{title}</span>
      </div>
      {action}
    </div>
    {children}
  </div>
);

export default function SettingsPage() {
  return (
    <div className="p-6 max-w-[720px] mx-auto space-y-5">
      <div>
        <p className="type-label mb-1.5">Account</p>
        <h1 className="type-display">Settings</h1>
      </div>

      {/* Organization */}
      <Section icon={Building2} title="Organization">
        <div style={{ padding:"20px" }} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Organization name" defaultValue="Acme Corp" />
            <Input label="Timezone" defaultValue="America/New_York" />
          </div>
          <Input label="Default document language" defaultValue="English (US)" />
          <div className="flex justify-end pt-1">
            <Button size="md">Save Changes</Button>
          </div>
        </div>
      </Section>

      {/* Members */}
      <Section icon={Users} title={`Team Members (${MEMBERS.length})`} action={<Button size="sm" variant="secondary">Invite</Button>}>
        <ul>
          {MEMBERS.map((m, i) => (
            <li
              key={m.email}
              style={{ display:"flex", alignItems:"center", gap:14, padding:"11px 20px", borderBottom: i<MEMBERS.length-1?"1px solid var(--hairline)":"none" }}
              className="hover:bg-[var(--overlay)] transition-colors duration-75"
            >
              <div style={{ background:"var(--ink)", color:"var(--paper)", borderRadius:"50%", width:28, height:28, fontSize:10.5, fontWeight:600, letterSpacing:"0.05em", flexShrink:0 }} className="flex items-center justify-center">
                {m.name.split(" ").map(n=>n[0]).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ fontSize:13, fontWeight:500, color:"var(--ink)" }}>{m.name}</p>
                <p style={{ fontSize:11.5, color:"var(--muted)" }}>{m.email}</p>
              </div>
              <Badge color={ROLE_COLOR[m.role as keyof typeof ROLE_COLOR]}>{ROLE_LABEL[m.role as keyof typeof ROLE_LABEL]}</Badge>
              <span style={{ fontSize:11, color:"var(--ghost)" }}>{m.joined}</span>
              <button style={{ fontSize:12, color:"var(--ghost)" }} className="hover:text-[var(--error)] transition-colors">Remove</button>
            </li>
          ))}
        </ul>
      </Section>

      {/* Integrations */}
      <Section icon={Link2} title="Integrations">
        <ul>
          {INTEGRATIONS.map((intg, i) => (
            <li
              key={intg.name}
              style={{ display:"flex", alignItems:"center", gap:14, padding:"12px 20px", borderBottom: i<INTEGRATIONS.length-1?"1px solid var(--hairline)":"none", cursor:"pointer" }}
              className="hover:bg-[var(--overlay)] transition-colors duration-75"
            >
              <span style={{ fontSize:18, width:24, textAlign:"center", flexShrink:0 }}>{intg.icon}</span>
              <div className="flex-1">
                <p style={{ fontSize:13, fontWeight:500, color:"var(--ink)" }}>{intg.name}</p>
                <p style={{ fontSize:11.5, color:"var(--muted)" }}>{intg.desc}</p>
              </div>
              <Badge color={intg.connected?"success":"muted"}>{intg.connected?"Connected":"—"}</Badge>
              <ChevronRight size={13} style={{ color:"var(--ghost)" }} />
            </li>
          ))}
        </ul>
      </Section>

      {/* API Keys */}
      <Section icon={Key} title="API Keys" action={<Button size="sm" variant="secondary">Generate</Button>}>
        <div style={{ padding:"16px 20px" }}>
          <div style={{ background:"var(--paper-dim)", border:"1px solid var(--hairline)", borderRadius:"var(--radius-sm)", padding:"10px 14px", display:"flex", alignItems:"center", gap:12 }}>
            <code style={{ fontFamily:"var(--font-mono)", fontSize:12, color:"var(--body)", flex:1 }}>
              nxs_live_••••••••••••••••••••••••k9f2
            </code>
            <Badge color="success">Active</Badge>
            <Button size="sm" variant="ghost">Reveal</Button>
            <Button size="sm" variant="destructive">Revoke</Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
