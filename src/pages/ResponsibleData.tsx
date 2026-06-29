import { ShieldCheck, Minimize2, Network, Lock, Eye, Clock3, MessageCircle, XCircle } from "lucide-react";
import { Card, PageHeader } from "../components/ui";

const PRINCIPLES = [
  { icon: Minimize2, title: "Minimisation", text: "Collecter uniquement les données nécessaires au fonctionnement du processus." },
  { icon: Network, title: "Centralisation raisonnée", text: "Éviter les copies inutiles et privilégier une source de référence claire." },
  { icon: Lock, title: "Accès maîtrisés", text: "Donner à chaque rôle uniquement les accès nécessaires." },
  { icon: Eye, title: "Traçabilité", text: "Savoir où une donnée est créée, modifiée, utilisée et archivée." },
  { icon: Clock3, title: "Conservation limitée", text: "Définir une durée de conservation et un mécanisme d'archivage ou de suppression." },
  { icon: MessageCircle, title: "Transparence", text: "Informer les utilisateurs de la manière dont les données sont utilisées." },
];

const LIMITS = [
  "ne remplace pas un DPO ;",
  "ne valide pas une conformité RGPD ;",
  "ne réalise pas de test de cybersécurité ;",
  "ne traite pas de données réelles ;",
  "ne fournit pas de conseil juridique ;",
  "ne doit pas être utilisé seul pour une décision à risque.",
];

export default function ResponsibleData() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Des données utiles, limitées, maîtrisées et compréhensibles" subtitle="Les principes qui guident une gouvernance des données responsable." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PRINCIPLES.map((p) => (
          <Card key={p.title} className="p-5">
            <div className="mb-2 flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/15 text-accent"><p.icon className="h-5 w-5" /></span><h3 className="font-bold text-ink">{p.title}</h3></div>
            <p className="text-sm leading-relaxed text-muted">{p.text}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-5 p-6">
        <div className="mb-3 flex items-center gap-2 text-ink"><ShieldCheck className="h-5 w-5 text-success" /><h3 className="font-bold">Ce que DataCompass ne fait pas</h3></div>
        <ul className="space-y-2">{LIMITS.map((l) => <li key={l} className="flex items-start gap-2 text-sm text-muted"><XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />{l}</li>)}</ul>
      </Card>
    </div>
  );
}
