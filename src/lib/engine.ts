import type {
  Analysis, AnalysisInput, DataRow, Graph, GraphEdge, GraphNode, RadarPoint, RiskLevel,
  Rules, ScenarioKey, Scores, Sensitivity, Status,
} from "./types";
import { SCENARIOS } from "../data/scenarios";
import { RISKS, QUICK_RECOS, ROADMAP, INDICATORS } from "../data/content";
import { uid, clamp } from "./utils";

type RadarPointT = RadarPoint;

const KEYWORDS: Record<Exclude<ScenarioKey, "generique">, string[]> = {
  reclamation: ["réclamation", "reclamation", "client", "e-mail", "mail", "service client", "plainte", "insatisfaction", "dossier", "formulaire"],
  onboarding: ["salarié", "salarie", "recrutement", "rh", "contrat", "arrivée", "onboarding", "badge", "ordinateur", "intégration", "integration"],
  factures: ["facture", "fournisseur", "comptabilité", "comptabilite", "paiement", "bon de commande", "validation", "règlement", "reglement"],
  materiel: ["ordinateur", "écran", "ecran", "téléphone", "telephone", "matériel", "materiel", "badge", "équipement", "equipement", "demande interne"],
  conges: ["congé", "conge", "absence", "validation", "manager", "planning", "vacances"],
};

export function detectScenario(text: string): ScenarioKey {
  const t = (text || "").toLowerCase();
  let best: ScenarioKey = "generique";
  let bestScore = 0;
  (Object.keys(KEYWORDS) as Exclude<ScenarioKey, "generique">[]).forEach((key) => {
    const s = KEYWORDS[key].reduce((acc, kw) => acc + (t.includes(kw) ? 1 : 0), 0);
    if (s > bestScore) { bestScore = s; best = key; }
  });
  return best;
}

const sensRank = (s: Sensitivity) => ({ faible: 1, "modérée": 2, "élevée": 3, "très élevée": 4 }[s]);
const sensRisk = (s: Sensitivity): RiskLevel => (sensRank(s) >= 3 ? "Élevé" : sensRank(s) === 2 ? "Modéré" : "Faible");

export function buildGraph(key: ScenarioKey): Graph {
  const sc = SCENARIOS[key];
  const [form, mail, file, tool] = sc.tools;
  const nodes: GraphNode[] = [
    { id: "a_entry", label: sc.entryActor, kind: "acteur", x: 0, y: 120, role: "Émetteur de la demande" },
    { id: "t_form", label: form, kind: "outil", x: 230, y: 30, role: "Canal d'entrée structuré", owner: "Équipe digitale" },
    { id: "t_mail", label: mail, kind: "outil", x: 230, y: 210, role: "Canal d'entrée non structuré", owner: "Service métier", risks: ["Échanges peu tracés", "Pièces jointes dispersées"] },
    { id: "a_mid", label: sc.midActor, kind: "acteur", x: 470, y: 120, role: "Traitement de la demande", owner: "Service métier" },
    { id: "t_file", label: file, kind: "outil", x: 700, y: 120, role: "Fichier de travail", owner: "Service métier", risks: ["Copies manuelles", "Accès non contrôlés"], recos: ["Remplacer par un outil central"] },
    { id: "a_end", label: sc.endActor, kind: "acteur", x: 930, y: 120, role: "Traitement final", owner: "Service concerné" },
    { id: "t_tool", label: tool, kind: "outil", x: 930, y: 300, role: "Outil métier de référence", owner: "DSI" },
  ];
  if (sc.prestataire) nodes.push({ id: "a_presta", label: "Prestataire externe", kind: "acteur", x: 1160, y: 120, role: "Traitement externalisé", risks: ["Partage hors outil central"] });

  // données (attachées sous le flux)
  sc.dataItems.slice(0, 4).forEach((d, i) => {
    nodes.push({ id: `d_${i}`, label: d.label, kind: "donnee", x: 120 + i * 250, y: 420, sensitivity: d.sensitivity, owner: "Donnée du dossier" });
  });

  const edges: GraphEdge[] = [
    { id: "e1", source: "a_entry", target: "t_form", channel: "Web", sensitivity: "modérée", traceability: "bonne", risk: "Faible", comment: "Saisie via formulaire structuré" },
    { id: "e2", source: "a_entry", target: "t_mail", channel: "E-mail", sensitivity: "modérée", traceability: "faible", risk: "Modéré", comment: "Certaines demandes arrivent directement par e-mail", manual: true },
    { id: "e3", source: "t_form", target: "a_mid", channel: "Notification", sensitivity: "modérée", traceability: "bonne", risk: "Faible", comment: "Notification au gestionnaire" },
    { id: "e4", source: "t_mail", target: "a_mid", channel: "E-mail", sensitivity: "élevée", traceability: "faible", risk: "Modéré", comment: "Lecture manuelle des e-mails" },
    { id: "e5", source: "a_mid", target: "t_file", channel: "Copie", sensitivity: "élevée", traceability: "faible", risk: "Élevé", comment: "Copie manuelle dans le fichier", manual: true },
    { id: "e6", source: "t_file", target: "a_end", channel: "Partage de fichier", sensitivity: "élevée", traceability: "faible", risk: "Élevé", comment: "Transfert non contrôlé", manual: true },
    { id: "e7", source: "a_end", target: "t_tool", channel: "Saisie", sensitivity: "modérée", traceability: "moyenne", risk: "Modéré", comment: "Report partiel dans l'outil métier", central: true },
  ];
  if (sc.prestataire) edges.push({ id: "e8", source: "a_end", target: "a_presta", channel: "E-mail", sensitivity: "très élevée", traceability: "faible", risk: "Élevé", comment: "Partage de données hors outil central" });
  edges.push({ id: "ed1", source: "d_2", target: "t_file", channel: "Stockage", sensitivity: sc.dataItems[2]?.sensitivity ?? "élevée", traceability: "faible", risk: "Élevé", comment: "Donnée sensible stockée dans le fichier" });
  edges.push({ id: "ed2", source: "d_0", target: "t_mail", channel: "Transit", sensitivity: sc.dataItems[0]?.sensitivity ?? "modérée", traceability: "faible", risk: "Modéré", comment: "Donnée transitant par e-mail" });

  return { nodes, edges };
}

const RULE_PRESETS: Record<ScenarioKey, Rules> = {
  reclamation: { r1: "Non", r2: "Partiellement", r3: "Oui", r4: "Oui", r5: "Non", r6: "Non", r7: "Partiellement", r8: "Non", r9: "Oui", r10: "Non" },
  onboarding: { r1: "Partiellement", r2: "Partiellement", r3: "Oui", r4: "Non", r5: "Partiellement", r6: "Partiellement", r7: "Oui", r8: "Partiellement", r9: "Oui", r10: "Non" },
  factures: { r1: "Oui", r2: "Oui", r3: "Partiellement", r4: "Non", r5: "Oui", r6: "Partiellement", r7: "Oui", r8: "Oui", r9: "Partiellement", r10: "Non" },
  materiel: { r1: "Partiellement", r2: "Oui", r3: "Partiellement", r4: "Non", r5: "Partiellement", r6: "Oui", r7: "Oui", r8: "Partiellement", r9: "Partiellement", r10: "Non" },
  conges: { r1: "Partiellement", r2: "Oui", r3: "Oui", r4: "Non", r5: "Oui", r6: "Partiellement", r7: "Oui", r8: "Oui", r9: "Partiellement", r10: "Non" },
  generique: { r1: "Partiellement", r2: "Partiellement", r3: "Oui", r4: "Non", r5: "Partiellement", r6: "Partiellement", r7: "Partiellement", r8: "Partiellement", r9: "Oui", r10: "Non" },
};
export const getRulePreset = (k: ScenarioKey): Rules => ({ ...RULE_PRESETS[k] });

const val = (r: Rules, i: number) => ({ Non: 0, Partiellement: 50, Oui: 100 }[r[`r${i}`]] ?? 50);
const inv = (x: number) => 100 - x;

function statusFrom(c: number): Status {
  if (c < 66) return "Risque élevé";
  if (c < 76) return "À renforcer";
  if (c < 80) return "Stable";
  return "Maîtrisé";
}
const riskFrom = (c: number): RiskLevel => (c < 66 ? "Élevé" : c < 77 ? "Modéré" : "Faible");

function buildDataRows(key: ScenarioKey): DataRow[] {
  const sc = SCENARIOS[key];
  const tools = sc.tools;
  return sc.dataItems.map((d, i) => {
    const r = sensRisk(d.sensitivity);
    return {
      data: d.label, category: d.category, sensitivity: d.sensitivity,
      tool: i % 2 === 0 ? tools[2] : tools[1],
      access: sensRank(d.sensitivity) >= 3 ? "À restreindre" : "Service métier",
      traceability: sensRank(d.sensitivity) >= 3 ? "faible" : "moyenne",
      retention: sensRank(d.sensitivity) >= 3 ? "Non définie" : "À préciser",
      risk: r,
      action: sensRank(d.sensitivity) >= 3 ? "Centraliser et limiter les accès" : "Éviter la duplication entre fichiers",
    };
  });
}

export function buildAnalysis(input: AnalysisInput): Analysis {
  const key = input.scenario || detectScenario(input.description);
  const sc = SCENARIOS[key];
  const rules = input.rules && Object.keys(input.rules).length ? input.rules : getRulePreset(key);

  // pénalité liée aux catégories sensibles sélectionnées
  const sensChosen = Object.values(input.categories || {}).filter((v) => v === "sensible" || v === "très sensible").length;
  const sensPenalty = Math.min(20, sensChosen * 3);

  const scores: Scores = {
    tracabilite: clamp((val(rules, 6) + inv(val(rules, 3)) + inv(val(rules, 9))) / 3),
    minimisation: clamp((inv(val(rules, 9)) + inv(val(rules, 3))) / 2 - sensPenalty * 0.5),
    acces: clamp((val(rules, 2) + inv(val(rules, 4))) / 2),
    conservation: clamp((val(rules, 5) + val(rules, 8)) / 2),
    transparence: clamp((val(rules, 7) + inv(val(rules, 10) * 0.6)) / 2),
    gouvernance: clamp((val(rules, 1) + val(rules, 2) + val(rules, 6) + val(rules, 5)) / 4),
    confiance: 0,
  };
  const avgScores = (scores.tracabilite + scores.minimisation + scores.acces + scores.conservation + scores.transparence + scores.gouvernance) / 6;
  const confiance = input.baseConfiance != null ? input.baseConfiance : clamp(0.55 * avgScores + 0.45 * sc.baseConfiance);
  scores.confiance = confiance;

  const graph = buildGraph(key);
  const flowsCount = graph.edges.filter((e) => !e.source.startsWith("d_")).length;
  const sensitiveCount = sc.dataItems.filter((d) => sensRank(d.sensitivity) >= 3).length + (sc.prestataire ? 1 : 0);
  const toolsCount = sc.tools.length + (sc.prestataire ? 1 : 0);
  const riskLevel = riskFrom(confiance);
  const prioRisks = riskLevel === "Élevé" ? 4 : riskLevel === "Modéré" ? 2 : 1;

  const radar: RadarPointT[] = [
    { axis: "Traçabilité", value: scores.tracabilite },
    { axis: "Accès", value: scores.acces },
    { axis: "Centralisation", value: clamp((val(rules, 1) + inv(val(rules, 9))) / 2) },
    { axis: "Minimisation", value: scores.minimisation },
    { axis: "Conservation", value: scores.conservation },
    { axis: "Transparence", value: scores.transparence },
    { axis: "Gouvernance", value: scores.gouvernance },
  ];

  const manualish = graph.edges.filter((e) => e.manual || e.risk === "Élevé").length;

  return {
    id: uid(),
    createdAt: new Date().toISOString(),
    title: input.name?.trim() || sc.title,
    subtitle: sc.subtitle,
    scenario: key,
    department: input.department?.trim() || "Direction des opérations",
    objective: input.objective?.trim() || sc.objective,
    volume: input.volume || sc.volume,
    confiance,
    riskLevel,
    flowsCount,
    sensitiveCount,
    toolsCount,
    prioRisks,
    potential: sc.potential,
    scores,
    radar,
    graph,
    dataRows: buildDataRows(key),
    risks: RISKS,
    quickRecos: QUICK_RECOS,
    mainReco: sc.mainReco,
    works: sc.works,
    toImprove: sc.toImprove,
    beforeAfter: {
      confiance: [confiance, clamp(Math.min(92, confiance + 23))],
      outils: [toolsCount, Math.max(3, toolsCount - 2)],
      fluxManuels: [manualish + 2, 2],
      doublons: [sensitiveCount + 1, 1],
      risques: [prioRisks, Math.max(1, prioRisks - 3)],
    },
    roadmap: ROADMAP,
    indicators: INDICATORS,
    reportContext: sc.reportContext,
    hypothesisNote: `Estimations pédagogiques générées localement à partir du scénario « ${sc.short} », des données déclarées et des règles actuelles (~${input.volume || sc.volume} dossiers/mois).`,
    status: statusFrom(confiance),
  };
}

export function makeSeed(key: ScenarioKey, over: Partial<Analysis> & { id: string }): Analysis {
  const sc = SCENARIOS[key];
  const base = buildAnalysis({
    name: sc.title, department: "Direction des opérations", objective: sc.objective, volume: sc.volume,
    description: sc.title, tools: sc.tools.join(", "), difficulties: "", sensitiveData: "", criticality: "Modérée",
    scenario: key, categories: {}, rules: getRulePreset(key), baseConfiance: sc.baseConfiance,
  });
  return { ...base, ...over };
}
