import type { Analysis } from "../lib/types";
import { makeSeed } from "../lib/engine";

export const KPIS = [
  { key: "maps", label: "Cartographies réalisées", value: "16", icon: "Map" },
  { key: "flows", label: "Flux analysés", value: "74", icon: "Share2" },
  { key: "risks", label: "Risques prioritaires", value: "12", icon: "ShieldAlert" },
  { key: "trust", label: "Score de confiance moyen", value: "73 / 100", icon: "Compass" },
];

export const ALERT = {
  title: "Plusieurs transferts de données ne sont pas centralisés",
  text: "Le parcours « Réclamation client » utilise quatre canaux différents, dont deux échanges par e-mail non structurés.",
  target: "dc-demo-reclamation",
};

export const CONFIANCE_BY_PROCESS = [
  { name: "Réclamation client", value: 61 },
  { name: "Onboarding salarié", value: 74 },
  { name: "Validation de factures", value: 82 },
  { name: "Demande de matériel", value: 78 },
  { name: "Gestion des congés", value: 68 },
];

export const RECENT_MAPS = [
  { id: "dc-demo-reclamation", name: "Réclamations clients", score: 61, status: "Risque élevé" as const },
  { id: "dc-demo-onboarding", name: "Onboarding RH", score: 74, status: "À renforcer" as const },
  { id: "dc-demo-factures", name: "Validation de factures", score: 82, status: "Maîtrisé" as const },
  { id: "dc-demo-materiel", name: "Demandes de matériel", score: 78, status: "Stable" as const },
];

export const PRIORITY_ACTIONS = [
  "Centraliser les fichiers Excel dispersés",
  "Limiter les transferts par e-mail",
  "Définir les responsables de données",
  "Mettre en place une durée de conservation",
  "Clarifier les accès aux outils internes",
];

export const EXAMPLE_DESCRIPTION =
  "Lorsqu'un client envoie une réclamation via un formulaire ou par e-mail, le service client reçoit ses coordonnées, son numéro de dossier et le détail de sa demande. Un collaborateur copie ensuite ces informations dans un tableau Excel, puis les transfère au service concerné. Certains échanges passent par e-mail et le suivi final est difficile à retrouver.";

function daysAgo(n: number): string { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString(); }

export const SEED_ANALYSES: Analysis[] = [
  makeSeed("reclamation", { id: "dc-demo-reclamation", title: "Réclamations clients", department: "Relation client", createdAt: daysAgo(1) }),
  makeSeed("onboarding", { id: "dc-demo-onboarding", title: "Onboarding RH", department: "Ressources humaines", createdAt: daysAgo(3) }),
  makeSeed("factures", { id: "dc-demo-factures", title: "Validation de factures", department: "Comptabilité", createdAt: daysAgo(5) }),
  makeSeed("conges", { id: "dc-demo-conges", title: "Gestion des congés", department: "Ressources humaines", createdAt: daysAgo(8) }),
  makeSeed("materiel", { id: "dc-demo-materiel", title: "Demandes de matériel", department: "Moyens généraux", createdAt: daysAgo(11) }),
  makeSeed("generique", { id: "dc-demo-commandes", title: "Suivi de commandes", department: "Logistique", createdAt: daysAgo(14) }),
];

export const DEMO_CASES = [
  { id: "dc-demo-reclamation", title: "Réclamations clients", icon: "MessageSquareWarning", score: 61, risk: "élevé", action: "centraliser les demandes", desc: "Transferts manuels et traçabilité limitée entre les canaux." },
  { id: "dc-demo-onboarding", title: "Onboarding salarié", icon: "UserPlus", score: 74, risk: "modéré", action: "limiter les accès aux documents RH", desc: "Documents RH sensibles circulant entre plusieurs outils." },
  { id: "dc-demo-factures", title: "Validation de factures", icon: "ReceiptText", score: 82, risk: "maîtrisé", action: "tracer les validations", desc: "Processus structuré ; traçabilité des validations à renforcer." },
  { id: "dc-demo-materiel", title: "Demandes de matériel", icon: "Laptop", score: 78, risk: "faible", action: "centraliser le suivi des équipements", desc: "Processus simple et peu sensible." },
  { id: "dc-demo-conges", title: "Gestion des congés", icon: "CalendarDays", score: 68, risk: "modéré", action: "éviter les échanges par e-mail", desc: "Des données RH transitent encore par e-mail." },
];

// Insights
export const INSIGHT_OF_WEEK =
  "Dans les scénarios simulés, les fichiers partagés et les échanges e-mail sont les deux principales sources de perte de traçabilité.";
export const AVG_TRUST = 73;

export const RISK_SPLIT = [
  { name: "Faible", value: 6 },
  { name: "Modéré", value: 7 },
  { name: "Élevé", value: 3 },
];
export const TOOLS_INVOLVED = [
  { label: "Boîte e-mail", value: 14 },
  { label: "Tableur / Excel", value: 12 },
  { label: "Formulaire web", value: 9 },
  { label: "Outil métier", value: 8 },
  { label: "Dossier partagé", value: 6 },
];
export const DATA_TYPES = [
  { label: "Identité", value: 16 },
  { label: "Dossier / demande", value: 13 },
  { label: "Documents", value: 11 },
  { label: "Financier", value: 7 },
  { label: "RH", value: 6 },
];
export const CENTRALIZED_SPLIT = [
  { name: "Centralisés", value: 41 },
  { name: "Non centralisés", value: 59 },
];
export const TRACE_BY_PROCESS = [
  { name: "Validation de factures", value: 80 },
  { name: "Demande de matériel", value: 72 },
  { name: "Onboarding RH", value: 64 },
  { name: "Gestion des congés", value: 58 },
  { name: "Réclamations clients", value: 47 },
];
export const RISK_CAUSES = [
  { label: "Données dupliquées", value: 22 },
  { label: "Transferts par e-mail", value: 26 },
  { label: "Accès non définis", value: 15 },
  { label: "Conservation inconnue", value: 12 },
  { label: "Outils multiples", value: 11 },
  { label: "Prestataires externes", value: 8 },
  { label: "Absence de suivi", value: 6 },
];
