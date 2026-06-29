import { Lightbulb, Compass } from "lucide-react";
import { Card, Badge, PageHeader, DemoNote } from "../components/ui";
import { TrustBars, Donut, C } from "../components/Charts";
import { INSIGHT_OF_WEEK, AVG_TRUST, RISK_SPLIT, TOOLS_INVOLVED, DATA_TYPES, CENTRALIZED_SPLIT, TRACE_BY_PROCESS, RISK_CAUSES } from "../data/demo";

export default function Insights() {
  return (
    <div>
      <PageHeader title="Insights" subtitle="Une lecture transversale des cartographies simulées pour prioriser la gouvernance des données." />
      <Card className="mb-5 border-accent/30 bg-accent/5 p-5">
        <div className="mb-1 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold text-ink">Insight de la semaine</h3><Badge tone="accent">Nouveau</Badge></div>
        <p className="text-sm leading-relaxed text-ink">{INSIGHT_OF_WEEK}</p>
      </Card>

      <Card className="mb-4 flex items-center justify-between p-5">
        <div><div className="text-sm text-muted">Score de confiance moyen</div><div className="mt-1 text-3xl font-extrabold text-ink">{AVG_TRUST} / 100</div></div>
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Compass className="h-5 w-5" /></span>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Principales causes de risque</h3><TrustBars data={RISK_CAUSES} colored={false} color={C.danger} suffix=" %" max={30} /></Card>
        <Card className="p-5"><h3 className="mb-2 font-bold text-ink">Répartition des niveaux de risque</h3><Donut data={RISK_SPLIT} colors={[C.success, C.warning, C.danger]} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Outils les plus impliqués</h3><TrustBars data={TOOLS_INVOLVED} colored={false} color={C.accent} suffix="" max={16} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Types de données les plus fréquents</h3><TrustBars data={DATA_TYPES} colored={false} color={C.violet} suffix="" max={18} /></Card>
        <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Traçabilité par processus</h3><TrustBars data={TRACE_BY_PROCESS} /></Card>
        <Card className="p-5"><h3 className="mb-2 font-bold text-ink">Flux centralisés / non centralisés</h3><Donut data={CENTRALIZED_SPLIT} colors={[C.success, C.danger]} /></Card>
      </div>
      <DemoNote className="mt-6 text-center" />
    </div>
  );
}
