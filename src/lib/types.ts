export type ScenarioKey = "reclamation" | "onboarding" | "factures" | "materiel" | "conges" | "generique";
export type RiskLevel = "Faible" | "Modéré" | "Élevé";
export type Sensitivity = "faible" | "modérée" | "élevée" | "très élevée";
export type NodeKind = "acteur" | "outil" | "donnee" | "cible";

export interface RadarPoint { axis: string; value: number; }

export interface GraphNode {
  id: string;
  label: string;
  kind: NodeKind;
  x: number;
  y: number;
  role?: string;
  sensitivity?: Sensitivity;
  owner?: string;
  risks?: string[];
  recos?: string[];
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  channel: string;
  sensitivity: Sensitivity;
  traceability: "bonne" | "moyenne" | "faible";
  risk: RiskLevel;
  comment: string;
  manual?: boolean;
  central?: boolean;
}

export interface Graph { nodes: GraphNode[]; edges: GraphEdge[]; }

export interface DataRow {
  data: string;
  category: string;
  sensitivity: Sensitivity;
  tool: string;
  access: string;
  traceability: "bonne" | "moyenne" | "faible";
  retention: string;
  risk: RiskLevel;
  action: string;
}

export interface RiskItem {
  title: string;
  impact: number;
  probability: number;
  data: string;
  tool: string;
  action: string;
  responsable: string;
  statut: "Ouvert" | "En cours" | "Surveillé";
}

export interface RoadmapPhase {
  range: string;
  goal: string;
  actions: string[];
  livrables: string[];
  responsable: string;
  indicateur: string;
  riskReduced: string;
  priority: "haute" | "moyenne" | "normale";
  statut: "À venir" | "En cours" | "Planifié";
}

export interface Scores {
  confiance: number;
  tracabilite: number;
  minimisation: number;
  acces: number;
  conservation: number;
  transparence: number;
  gouvernance: number;
}

export interface BeforeAfter {
  confiance: [number, number];
  outils: [number, number];
  fluxManuels: [number, number];
  doublons: [number, number];
  risques: [number, number];
}

export interface DataCategoryChoice { [category: string]: "non" | "utilisée" | "sensible" | "très sensible"; }
export interface Rules { [k: string]: "Non" | "Partiellement" | "Oui"; }

export interface AnalysisInput {
  name: string;
  department: string;
  objective: string;
  volume: number;
  description: string;
  tools: string;
  difficulties: string;
  sensitiveData: string;
  criticality: string;
  scenario: ScenarioKey;
  categories: DataCategoryChoice;
  rules: Rules;
  baseConfiance?: number;
}

export interface Analysis {
  id: string;
  createdAt: string;
  title: string;
  subtitle: string;
  scenario: ScenarioKey;
  department: string;
  objective: string;
  volume: number;
  confiance: number;
  riskLevel: RiskLevel;
  flowsCount: number;
  sensitiveCount: number;
  toolsCount: number;
  prioRisks: number;
  potential: "faible" | "moyen" | "élevé";
  scores: Scores;
  radar: { axis: string; value: number }[];
  graph: Graph;
  dataRows: DataRow[];
  risks: RiskItem[];
  quickRecos: string[];
  mainReco: string;
  works: string[];
  toImprove: string[];
  beforeAfter: BeforeAfter;
  roadmap: RoadmapPhase[];
  indicators: string[];
  reportContext: string;
  hypothesisNote: string;
  status: Status;
}

export type Status = "Maîtrisé" | "Stable" | "À renforcer" | "Risque élevé";
