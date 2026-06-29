import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, Button, Badge, PageHeader, DemoNote } from "../components/ui";
import { Icon } from "../components/Icon";
import { DEMO_CASES } from "../data/demo";

const riskTone = (r: string) => (r === "faible" || r === "maîtrisé" ? "success" : r === "modéré" ? "warning" : "danger");

export default function Demos() {
  const nav = useNavigate();
  return (
    <div>
      <PageHeader title="Cas de démonstration" subtitle="Cinq cartographies complètes, prêtes à explorer. Idéal pour découvrir DataCompass en un clic." />
      <div className="grid gap-4 md:grid-cols-2">
        {DEMO_CASES.map((c) => (
          <Card key={c.id} className="flex flex-col p-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent"><Icon name={c.icon} className="h-5 w-5" /></span>
              <Badge tone="accent">Confiance {c.score} / 100</Badge>
            </div>
            <h3 className="text-lg font-bold text-ink">{c.title}</h3>
            <p className="mt-1 flex-1 text-sm text-muted">{c.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs"><Badge tone={riskTone(c.risk) as never}>Risque {c.risk}</Badge><span className="chip">Priorité : {c.action}</span></div>
            <Button variant="primary" className="mt-5 w-full" onClick={() => nav(`/cartographie/${c.id}`)}>Ouvrir la cartographie <ArrowRight className="h-4 w-4" /></Button>
          </Card>
        ))}
      </div>
      <DemoNote className="mt-6 text-center" />
    </div>
  );
}
