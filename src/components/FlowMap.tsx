import { useMemo, useState } from "react";
import { ReactFlow, Background, Controls, Handle, Position, MarkerType, type NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { User, Wrench, Database, X, ShieldAlert, Sparkles, AlertTriangle } from "lucide-react";
import type { Graph, GraphNode, NodeKind, Sensitivity } from "../lib/types";
import { Button, Badge } from "./ui";
import { cn } from "../lib/utils";

const KIND_STYLE: Record<NodeKind, { ring: string; text: string; icon: typeof User }> = {
  acteur: { ring: "border-violet/50", text: "text-violet", icon: User },
  outil: { ring: "border-accent/50", text: "text-accent", icon: Wrench },
  donnee: { ring: "border-warning/50", text: "text-warning", icon: Database },
  cible: { ring: "border-success/50", text: "text-success", icon: Database },
};
const sensRank = (s?: Sensitivity) => (s ? { faible: 1, "modérée": 2, "élevée": 3, "très élevée": 4 }[s] : 0);
const riskHex = (r: string) => (r === "Élevé" ? "#f87171" : r === "Modéré" ? "#fbbf24" : "#34d399");

function DCNode({ data }: NodeProps) {
  const d = data as unknown as { label: string; kind: NodeKind; sensitivity?: Sensitivity; dim?: boolean; sel?: boolean };
  const st = KIND_STYLE[d.kind];
  const I = st.icon;
  return (
    <div className={cn("flex items-center gap-2 rounded-xl border bg-surface px-3 py-2 shadow-card transition-opacity", st.ring, d.dim && "opacity-25", d.sel && "ring-2 ring-accent")}>
      <Handle type="target" position={Position.Left} className="!h-2 !w-2 !border-0 !bg-line" />
      <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-surface2", st.text)}><I className="h-4 w-4" /></span>
      <div className="leading-tight">
        <div className="text-[12px] font-semibold text-ink">{d.label}</div>
        <div className="text-[9px] uppercase tracking-wide text-muted">{d.kind}{d.sensitivity ? ` · ${d.sensitivity}` : ""}</div>
      </div>
      <Handle type="source" position={Position.Right} className="!h-2 !w-2 !border-0 !bg-line" />
    </div>
  );
}
const nodeTypes = { dc: DCNode };

const FILTERS = [
  { key: "tous", label: "Tous les flux" },
  { key: "sensibles", label: "Données sensibles" },
  { key: "risque", label: "Flux à risque" },
  { key: "noncentral", label: "Non centralisés" },
  { key: "outils", label: "Par outil" },
  { key: "acteurs", label: "Par acteur" },
];

export function FlowMap({ graph }: { graph: Graph }) {
  const [filter, setFilter] = useState("tous");
  const [highlight, setHighlight] = useState(false);
  const [sel, setSel] = useState<GraphNode | null>(null);

  const { rfNodes, rfEdges, priorities } = useMemo(() => {
    const keepEdge = (e: Graph["edges"][number]) => {
      switch (filter) {
        case "sensibles": return sensRank(e.sensitivity) >= 3;
        case "risque": return e.risk !== "Faible";
        case "noncentral": return !!e.manual || (!e.central && e.risk === "Élevé");
        default: return true;
      }
    };
    const nodeKindOk = (n: GraphNode) => (filter === "outils" ? n.kind === "outil" : filter === "acteurs" ? n.kind === "acteur" : true);

    let edges = graph.edges.filter(keepEdge);
    if (filter === "outils" || filter === "acteurs") {
      edges = graph.edges.filter((e) => {
        const s = graph.nodes.find((n) => n.id === e.source); const t = graph.nodes.find((n) => n.id === e.target);
        return s && t && nodeKindOk(s) && nodeKindOk(t);
      });
    }
    const visibleIds = new Set<string>();
    edges.forEach((e) => { visibleIds.add(e.source); visibleIds.add(e.target); });
    const showAllNodes = filter === "tous";

    const rfNodes = graph.nodes.map((n) => ({
      id: n.id, type: "dc", position: { x: n.x, y: n.y },
      data: { label: n.label, kind: n.kind, sensitivity: n.sensitivity, dim: !showAllNodes && !visibleIds.has(n.id) && !nodeKindOk(n), sel: sel?.id === n.id },
    }));

    const rfEdges = graph.edges.map((e) => {
      const visible = edges.includes(e);
      const col = highlight ? riskHex(e.risk) : "rgba(148,163,184,0.5)";
      return {
        id: e.id, source: e.source, target: e.target,
        animated: e.risk !== "Faible", hidden: !visible,
        label: highlight && e.risk === "Élevé" ? e.channel : undefined,
        labelStyle: { fill: "#e7ecf6", fontSize: 9 }, labelBgStyle: { fill: "#0f1a26" },
        style: { stroke: col, strokeWidth: highlight && e.risk === "Élevé" ? 2.5 : 1.5 },
        markerEnd: { type: MarkerType.ArrowClosed, color: col },
      };
    });

    const priorities = graph.edges.filter((e) => e.risk === "Élevé").map((e) => {
      const s = graph.nodes.find((n) => n.id === e.source)?.label; const t = graph.nodes.find((n) => n.id === e.target)?.label;
      return `${s} → ${t} : ${e.comment}`;
    });
    return { rfNodes, rfEdges, priorities };
  }, [graph, filter, highlight, sel]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button key={f.key} onClick={() => setFilter(f.key)} className={cn("rounded-full border px-3 py-1 text-xs font-medium transition-all focus-ring", filter === f.key ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:text-ink")}>{f.label}</button>
          ))}
        </div>
        <Button variant={highlight ? "primary" : "secondary"} size="sm" onClick={() => setHighlight((v) => !v)}><ShieldAlert className="h-4 w-4" /> {highlight ? "Masquer les zones à risque" : "Mettre en évidence les zones à risque"}</Button>
      </div>

      <div className="relative h-[520px] overflow-hidden rounded-2xl border border-line bg-surface2/20">
        <ReactFlow nodes={rfNodes} edges={rfEdges} nodeTypes={nodeTypes} fitView minZoom={0.3}
          onNodeClick={(_, n) => setSel(graph.nodes.find((g) => g.id === n.id) ?? null)}
          proOptions={{ hideAttribution: true }}>
          <Background color="rgba(148,163,184,0.25)" gap={22} />
          <Controls showInteractive={false} />
        </ReactFlow>

        {/* Légende */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1 rounded-xl border border-line bg-surface/90 p-2.5 text-[11px] backdrop-blur">
          <span className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-full bg-violet" /> Acteur</span>
          <span className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-full bg-accent" /> Outil</span>
          <span className="flex items-center gap-1.5 text-muted"><span className="h-2 w-2 rounded-full bg-warning" /> Donnée</span>
          {highlight && <><span className="mt-1 flex items-center gap-1.5 text-muted"><span className="h-0.5 w-4 bg-danger" /> Risque élevé</span><span className="flex items-center gap-1.5 text-muted"><span className="h-0.5 w-4 bg-warning" /> Vigilance</span></>}
        </div>

        {/* Panneau latéral nœud */}
        {sel && (
          <aside className="absolute right-0 top-0 h-full w-72 overflow-y-auto border-l border-line bg-surface/95 p-4 backdrop-blur">
            <div className="mb-3 flex items-start justify-between">
              <div><h4 className="font-bold text-ink">{sel.label}</h4><Badge tone={sel.kind === "acteur" ? "violet" : sel.kind === "outil" ? "accent" : "warning"} className="mt-1 capitalize">{sel.kind}</Badge></div>
              <button onClick={() => setSel(null)} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-surface2/60 hover:text-ink"><X className="h-4 w-4" /></button>
            </div>
            {sel.role && <P label="Rôle">{sel.role}</P>}
            {sel.sensitivity && <P label="Sensibilité"><span className="capitalize">{sel.sensitivity}</span></P>}
            {sel.owner && <P label="Propriétaire">{sel.owner}</P>}
            {sel.risks && sel.risks.length > 0 && (
              <div className="mt-3"><div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-danger"><AlertTriangle className="h-3.5 w-3.5" /> Risques</div><ul className="space-y-1">{sel.risks.map((r) => <li key={r} className="text-xs text-muted">• {r}</li>)}</ul></div>
            )}
            {sel.recos && sel.recos.length > 0 && (
              <div className="mt-3"><div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-accent"><Sparkles className="h-3.5 w-3.5" /> Recommandations</div><ul className="space-y-1">{sel.recos.map((r) => <li key={r} className="text-xs text-muted">• {r}</li>)}</ul></div>
            )}
          </aside>
        )}
      </div>

      {highlight && priorities.length > 0 && (
        <div className="mt-3 rounded-2xl border border-danger/30 bg-danger/5 p-4">
          <div className="mb-2 flex items-center gap-2 text-danger"><ShieldAlert className="h-5 w-5" /><h4 className="font-bold text-ink">Zones à risque prioritaires</h4></div>
          <ul className="space-y-1">{priorities.map((p) => <li key={p} className="flex gap-2 text-sm text-muted"><span className="mt-0.5 text-danger">•</span>{p}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

function P({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="mt-3"><div className="text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</div><div className="text-sm text-ink">{children}</div></div>;
}
