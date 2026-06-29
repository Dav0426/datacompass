import type { RiskItem, RoadmapPhase } from "../lib/types";

export const RISKS: RiskItem[] = [
  { title: "Multiplication des fichiers Excel", impact: 70, probability: 72, data: "Dossiers clients", tool: "Tableur", action: "Centraliser dans un outil unique de référence.", responsable: "Responsable processus", statut: "Ouvert" },
  { title: "Transferts par e-mail", impact: 74, probability: 78, data: "Pièces & dossiers", tool: "Boîte e-mail", action: "Remplacer les transferts par un routage centralisé.", responsable: "Chef de projet data", statut: "Ouvert" },
  { title: "Accès non clairement définis", impact: 76, probability: 58, data: "Données sensibles", tool: "Dossier partagé", action: "Définir des rôles et des droits d'accès.", responsable: "Responsable sécurité", statut: "En cours" },
  { title: "Absence de durée de conservation", impact: 64, probability: 60, data: "Justificatifs", tool: "Tous", action: "Définir une politique de conservation et d'archivage.", responsable: "Référent données", statut: "Ouvert" },
  { title: "Données sensibles partagées hors outil central", impact: 82, probability: 46, data: "Documents RH/financiers", tool: "E-mail / prestataire", action: "Limiter le partage aux canaux maîtrisés.", responsable: "Responsable sécurité", statut: "Surveillé" },
  { title: "Manque de suivi des modifications", impact: 58, probability: 54, data: "Statuts & historiques", tool: "Tableur", action: "Tracer les modifications importantes.", responsable: "Référent données", statut: "Ouvert" },
  { title: "Risque de doublons", impact: 56, probability: 66, data: "Coordonnées", tool: "Excel / e-mail", action: "Supprimer les copies au profit d'une source unique.", responsable: "Responsable processus", statut: "Ouvert" },
];

export const QUICK_RECOS = [
  "Centraliser les demandes",
  "Réduire les fichiers partagés",
  "Limiter les accès par rôle",
  "Définir les durées de conservation",
  "Créer une règle de suppression ou d'archivage",
  "Tracer les modifications importantes",
];

export const ROADMAP: RoadmapPhase[] = [
  { range: "0 à 30 jours", goal: "Cartographier et cadrer", actions: ["Cartographier les données réellement utilisées", "Identifier les fichiers et boîtes e-mail critiques", "Définir les responsables de données", "Limiter les copies inutiles", "Créer une première liste de règles d'accès"], livrables: ["Cartographie des données", "Liste des responsables"], responsable: "Référent données", indicateur: "Données critiques identifiées", riskReduced: "Données dupliquées", priority: "haute", statut: "En cours" },
  { range: "31 à 60 jours", goal: "Centraliser et encadrer", actions: ["Centraliser les dossiers dans un outil unique", "Créer des rôles d'accès", "Définir les règles d'archivage", "Tester un périmètre pilote", "Former les utilisateurs aux bonnes pratiques"], livrables: ["Outil central pilote", "Matrice des rôles"], responsable: "Chef de projet data", indicateur: "Dossiers centralisés sur le pilote", riskReduced: "Accès non définis", priority: "haute", statut: "Planifié" },
  { range: "61 à 90 jours", goal: "Généraliser et suivre", actions: ["Réduire les échanges non structurés", "Généraliser le suivi centralisé", "Mettre en place des indicateurs de qualité", "Documenter les règles", "Revoir les risques et ajuster le processus"], livrables: ["Suivi généralisé", "Documentation des règles"], responsable: "Responsable processus", indicateur: "Baisse des flux e-mail", riskReduced: "Transferts par e-mail", priority: "moyenne", statut: "Planifié" },
];

export const INDICATORS = [
  "Nombre de fichiers dupliqués",
  "Nombre de flux par e-mail",
  "Taux de dossiers centralisés",
  "Nombre d'accès non utilisés",
  "Taux de respect des règles de conservation",
  "Nombre d'incidents ou erreurs de suivi",
  "Satisfaction des équipes",
];

export const DISCLAIMER =
  "Cette analyse est un support de réflexion. Elle ne remplace pas une analyse de conformité, de sécurité ou de protection des données réalisée par des spécialistes.";
