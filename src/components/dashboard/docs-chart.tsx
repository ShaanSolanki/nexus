"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line,
} from "recharts";

const barData = [
  { day: "Mon", docs: 18 }, { day: "Tue", docs: 32 }, { day: "Wed", docs: 24 },
  { day: "Thu", docs: 41 }, { day: "Fri", docs: 37 }, { day: "Sat", docs: 12 }, { day: "Sun", docs: 8 },
];

const lineData = [
  { date: "Jun 1", acc: 91.2 }, { date: "Jun 3", acc: 92.8 }, { date: "Jun 5", acc: 90.5 },
  { date: "Jun 7", acc: 93.1 }, { date: "Jun 9", acc: 94.0 }, { date: "Jun 11", acc: 93.6 },
  { date: "Jun 13", acc: 94.8 }, { date: "Jun 15", acc: 95.2 },
];

const TT: React.CSSProperties = {
  background: "var(--surface)",
  border: "1px solid var(--hairline)",
  borderRadius: "4px",
  fontSize: 12,
  color: "var(--body)",
  boxShadow: "none",
};

export function DocsProcessedChart() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }} className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="type-heading">Documents Processed</p>
          <p style={{ fontSize: 11.5, color: "var(--muted)" }}>Last 7 days</p>
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--muted)", background: "var(--overlay)", border: "1px solid var(--hairline)", borderRadius: 4, padding: "2px 8px" }}>
          172 total
        </span>
      </div>
      <ResponsiveContainer width="100%" height={148}>
        <BarChart data={barData} barSize={16}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--hairline)" vertical={false} />
          <XAxis dataKey="day" tick={{ fill: "var(--ghost)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "var(--ghost)", fontSize: 11 }} axisLine={false} tickLine={false} width={24} />
          <Tooltip contentStyle={TT} cursor={{ fill: "var(--overlay)" }} />
          <Bar dataKey="docs" fill="var(--ink)" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AccuracyTrendChart() {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--hairline)", borderRadius: "var(--radius-md)" }} className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="type-heading">Extraction Accuracy</p>
          <p style={{ fontSize: 11.5, color: "var(--muted)" }}>14-day trend (%)</p>
        </div>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--success)", background: "var(--success-bg)", borderRadius: 4, padding: "2px 8px" }}>
          94.8%
        </span>
      </div>
      <ResponsiveContainer width="100%" height={148}>
        <LineChart data={lineData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--hairline)" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: "var(--ghost)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis domain={[88, 97]} tick={{ fill: "var(--ghost)", fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
          <Tooltip contentStyle={TT} />
          <Line type="monotone" dataKey="acc" stroke="var(--accent)" strokeWidth={1.5} dot={false} activeDot={{ r: 3, fill: "var(--accent)" }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
