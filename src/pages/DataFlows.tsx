import { ShieldAlert } from "lucide-react";
import { Card, PageHeader, DemoNote } from "../components/ui";
import { FlowMap } from "../components/FlowMap";
import type { Graph } from "../lib/types";

const GLOBAL: Graph = {
  nodes: [
    { id: "client", label: "Client", kind: "acteur", x: 0, y: 40, role: "Flux clients" },
    { id: "rh", label: "Salarié / RH", kind: "acteur", x: 0, y: 180, role: "Flux RH" },
    { id: "fin", label: "Fournisseur", kind: "acteur", x: 0, y: 320, role: "Flux financiers" },
    { id: "interne", label: "Collaborateur", kind: "acteur", x: 0, y: 460, role: "Flux internes" },
    { id: "mail", label: "Boîte e-mail", kind: "outil", x: 320, y: 150, role: "Canal partagé", risks: ["Concentration de risques", "Échanges non tracés"] },
    { id: "excel", label: "Fichiers Excel", kind: "outil", x: 320, y: 330, role: "Stockage parallèle", risks: ["Copies multiples", "Accès non contrôlés"] },
    { id: "central", label: "Outil central", kind: "cible", x: 660, y: 150, role: "Source de référence", recos: ["Centraliser les flux ici"] },
    { id: "ia", label: "Assistant intelligent", kind: "outil", x: 660, y: 330, role: "Outil automatisé / IA", sensitivity: "élevée" },
    { id: "presta", label: "Prestataire externe", kind: "acteur", x: 980, y: 240, role: "Traitement externalisé", risks: ["Partage externe"] },
    { id: "d_sens", label: "Données sensibles", kind: "donnee", x: 320, y: 500, sensitivity: "très élevée" },
  ],
  edges: [
    { id: "g1", source: "client", target: "mail", channel: "E-mail", sensitivity: "modérée", traceability: "faible", risk: "Modéré", comment: "Demandes clients par e-mail" },
    { id: "g2", source: "rh", target: "mail", channel: "E-mail", sensitivity: "élevée", traceability: "faible", risk: "Élevé", comment: "Documents RH par e-mail" },
    { id: "g3", source: "fin", target: "mail", channel: "E-mail", sensitivity: "élevée", traceability: "faible", risk: "Élevé", comment: "Factures et RIB par e-mail" },
    { id: "g4", source: "interne", target: "excel", channel: "Fichier", sensitivity: "modérée", traceability: "moyenne", risk: "Modéré", comment: "Suivi dans un tableur" },
    { id: "g5", source: "mail", target: "excel", channel: "Copie", sensitivity: "élevée", traceability: "faible", risk: "Élevé", comment: "Copie manuelle vers Excel", manual: true },
    { id: "g6", source: "excel", target: "central", channel: "Report", sensitivity: "modérée", traceability: "moyenne", risk: "Modéré", comment: "Report partiel dans l'outil central", central: true },
    { id: "g7", source: "mail", target: "central", channel: "Saisie", sensitivity: "modérée", traceability: "moyenne", risk: "Modéré", comment: "Ressaisie depuis les e-mails" },
    { id: "g8", source: "central", target: "ia", channel: "API", sensitivity: "élevée", traceability: "bonne", risk: "Modéré", comment: "Traitement automatisé / IA" },
    { id: "g9", source: "excel", target: "presta", channel: "E-mail", sensitivity: "très élevée", traceability: "faible", risk: "Élevé", comment: "Partage externe hors outil central" },
    { id: "gd1", source: "d_sens", target: "excel", channel: "Stockage", sensitivity: "très élevée", traceability: "faible", risk: "Élevé", comment: "Données sensibles dans des fichiers partagés" },
  ],
};

export default function DataFlows() {
  return (
    <div>
      <PageHeader title="Flux de données" subtitle="Vue d'ensemble des flux entre acteurs, outils et données dans les processus simulés." />
      <Card className="mb-4 border-danger/30 bg-danger/5 p-5">
        <div className="mb-1 flex items-center gap-2 text-danger"><ShieldAlert className="h-5 w-5" /><h3 className="font-bold text-ink">Zone la plus sensible</h3></div>
        <p className="text-sm text-muted">Les échanges entre la boîte e-mail et les fichiers Excel concentrent <b className="text-ink">38 %</b> des risques détectés dans les scénarios simulés.</p>
      </Card>
      <FlowMap graph={GLOBAL} />
      <DemoNote className="mt-4 text-center" />
    </div>
  );
}
