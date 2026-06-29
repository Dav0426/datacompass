import { useState } from "react";
import type { RiskItem } from "../lib/types";
import { cn } from "../lib/utils";

const riskColor = (r: RiskItem) => {
  const sev = (r.impact + r.probability) / 2;
  return sev >= 65 ? "#f87171" : sev >= 45 ? "#fbbf24" : "#34d399";
};

export function RiskMatrix({ risks }: { risks: RiskItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="relative">
        <svg viewBox="0 0 100 100" className="aspect-square w-full rounded-2xl border border-line bg-surface2/30">
          <line x1="50" y1="4" x2="50" y2="96" stroke="rgba(148,163,184,0.15)" strokeWidth="0.4" />
          <line x1="4" y1="50" x2="96" y2="50" stroke="rgba(148,163,184,0.15)" strokeWidth="0.4" />
          <text x="74" y="13" fill="#f87171" fontSize="3.2" textAnchor="middle" opacity="0.8">Prioritaire</text>
          <text x="26" y="92" fill="#34d399" fontSize="3.2" textAnchor="middle" opacity="0.8">Faible</text>
          {risks.map((r, i) => (
            <g key={i} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} className="cursor-pointer">
              <circle cx={r.probability} cy={100 - r.impact} r={active === i ? 4 : 2.8} fill={riskColor(r)} stroke="#08111a" strokeWidth="0.5" opacity={active === null || active === i ? 1 : 0.45} />
              <text x={r.probability} y={100 - r.impact + 1} fill="#08111a" fontSize="2.6" textAnchor="middle" fontWeight="700">{i + 1}</text>
            </g>
          ))}
        </svg>
        <span className="absolute -bottom-0.5 right-1 text-[10px] text-muted">Probabilité →</span>
        <span className="absolute left-1 top-0 text-[10px] text-muted">↑ Impact</span>
      </div>
      <ol className="space-y-2">
        {risks.map((r, i) => (
          <li key={i} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} className={cn("flex items-start gap-3 rounded-xl border bg-surface p-3 transition-all", active === i ? "border-accent/50" : "border-line")}>
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold text-[#08111a]" style={{ background: riskColor(r) }}>{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2"><span className="font-medium text-ink">{r.title}</span><span className="chip">{r.tool}</span><span className="chip">{r.statut}</span></div>
              <p className="mt-0.5 text-xs text-muted">{r.action} <span className="text-muted/70">· {r.responsable}</span></p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
