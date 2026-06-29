import type { ScenarioKey, Sensitivity } from "../lib/types";

export interface DataItem { label: string; category: string; sensitivity: Sensitivity; }

export interface ScenarioMeta {
  key: ScenarioKey;
  title: string;
  icon: string;
  short: string;
  subtitle: string;
  objective: string;
  volume: number;
  baseConfiance: number;
  potential: "faible" | "moyen" | "élevé";
  sensitivity: Sensitivity;
  prestataire: boolean;
  entryActor: string;
  midActor: string;
  endActor: string;
  tools: string[]; // [canal d'entrée, boîte e-mail, fichier, outil métier]
  dataItems: DataItem[];
  works: string[];
  toImprove: string[];
  mainReco: string;
  reportContext: string;
}

export const SCENARIOS: Record<ScenarioKey, ScenarioMeta> = {
  reclamation: {
    key: "reclamation", title: "Réclamations clients", icon: "MessageSquareWarning", short: "Réclamations clients",
    subtitle: "Le processus présente plusieurs transferts manuels et une traçabilité limitée entre les canaux.",
    objective: "Traiter les réclamations clients et en assurer le suivi.", volume: 420, baseConfiance: 61, potential: "élevé",
    sensitivity: "élevée", prestataire: true,
    entryActor: "Client", midActor: "Conseiller service client", endActor: "Service concerné",
    tools: ["Formulaire web", "Boîte e-mail", "Tableau Excel", "Outil de suivi"],
    dataItems: [
      { label: "Coordonnées client", category: "identité", sensitivity: "modérée" },
      { label: "Numéro de dossier", category: "administratif", sensitivity: "modérée" },
      { label: "Contenu de la réclamation", category: "dossier client", sensitivity: "élevée" },
      { label: "Pièce justificative", category: "document", sensitivity: "élevée" },
      { label: "Historique des échanges", category: "dossier client", sensitivity: "modérée" },
    ],
    works: ["Les demandes sont identifiables", "Les équipes concernées sont connues", "Un suivi existe, même s'il est dispersé"],
    toImprove: ["Fichiers dispersés", "Transferts non centralisés", "Accès peu formalisés", "Durée de conservation inconnue", "Risque de doublons"],
    mainReco: "Centraliser les demandes dans un outil unique, limiter les transferts manuels par e-mail, définir les rôles d'accès et mettre en place un suivi clair du cycle de vie des dossiers.",
    reportContext: "Lorsqu'un client envoie une réclamation, ses coordonnées et sa demande arrivent par e-mail, sont copiées dans un fichier Excel puis transférées au service concerné, avec un suivi final difficile à retrouver.",
  },
  onboarding: {
    key: "onboarding", title: "Onboarding RH", icon: "UserPlus", short: "Onboarding RH",
    subtitle: "Des documents RH sensibles circulent entre plusieurs outils, avec des accès à mieux encadrer.",
    objective: "Intégrer un nouveau salarié et préparer ses accès et son matériel.", volume: 90, baseConfiance: 74, potential: "moyen",
    sensitivity: "très élevée", prestataire: false,
    entryActor: "Nouveau salarié", midActor: "Chargé RH", endActor: "Manager & IT",
    tools: ["Formulaire RH", "Boîte e-mail", "Dossier partagé", "SIRH"],
    dataItems: [
      { label: "Identité du salarié", category: "identité", sensitivity: "modérée" },
      { label: "Contrat de travail", category: "RH", sensitivity: "très élevée" },
      { label: "Pièces justificatives", category: "document", sensitivity: "élevée" },
      { label: "Coordonnées bancaires", category: "financier", sensitivity: "très élevée" },
      { label: "Matériel attribué", category: "professionnel", sensitivity: "faible" },
    ],
    works: ["Les étapes d'intégration sont connues", "Les acteurs RH/IT sont identifiés", "Un dossier salarié existe"],
    toImprove: ["Documents RH par e-mail", "Accès trop larges au dossier partagé", "Conservation non définie", "Copies multiples des justificatifs"],
    mainReco: "Centraliser le dossier d'onboarding dans le SIRH, restreindre les accès aux documents RH par rôle, et définir une durée de conservation des justificatifs.",
    reportContext: "L'onboarding d'un salarié fait circuler contrat, justificatifs et coordonnées bancaires entre un formulaire RH, des e-mails et un dossier partagé avant centralisation dans le SIRH.",
  },
  factures: {
    key: "factures", title: "Validation de factures", icon: "ReceiptText", short: "Validation de factures",
    subtitle: "Un processus globalement maîtrisé ; la traçabilité des validations reste à renforcer.",
    objective: "Contrôler et valider les factures fournisseurs.", volume: 320, baseConfiance: 82, potential: "moyen",
    sensitivity: "modérée", prestataire: false,
    entryActor: "Fournisseur", midActor: "Comptabilité", endActor: "Responsable validation",
    tools: ["Portail fournisseur", "Boîte e-mail", "Tableur de suivi", "ERP comptable"],
    dataItems: [
      { label: "Coordonnées fournisseur", category: "identité", sensitivity: "faible" },
      { label: "Facture", category: "financier", sensitivity: "modérée" },
      { label: "Bon de commande", category: "administratif", sensitivity: "modérée" },
      { label: "Montant et RIB", category: "financier", sensitivity: "élevée" },
      { label: "Historique de validation", category: "administratif", sensitivity: "faible" },
    ],
    works: ["Circuit de validation existant", "Données dans un ERP", "Contrôles déjà en place"],
    toImprove: ["Validations peu tracées", "Tableur de suivi parallèle", "Quelques échanges par e-mail"],
    mainReco: "Tracer systématiquement les validations dans l'ERP, supprimer le tableur parallèle et limiter les échanges de RIB par e-mail.",
    reportContext: "La validation des factures s'appuie sur un ERP comptable, mais un tableur de suivi parallèle et des échanges e-mail réduisent la traçabilité des validations.",
  },
  materiel: {
    key: "materiel", title: "Demandes de matériel", icon: "Laptop", short: "Demandes de matériel",
    subtitle: "Un processus simple et peu sensible ; la centralisation du suivi apporterait de la clarté.",
    objective: "Gérer les demandes de matériel interne.", volume: 260, baseConfiance: 78, potential: "moyen",
    sensitivity: "faible", prestataire: false,
    entryActor: "Collaborateur", midActor: "Moyens généraux", endActor: "Service IT",
    tools: ["Formulaire interne", "Boîte e-mail", "Tableur de suivi", "Outil de tickets"],
    dataItems: [
      { label: "Identité du demandeur", category: "identité", sensitivity: "faible" },
      { label: "Type de matériel", category: "professionnel", sensitivity: "faible" },
      { label: "Numéro de badge", category: "professionnel", sensitivity: "modérée" },
      { label: "Statut de la demande", category: "administratif", sensitivity: "faible" },
      { label: "Historique d'attribution", category: "professionnel", sensitivity: "faible" },
    ],
    works: ["Demandes simples et structurées", "Peu de données sensibles", "Acteurs clairement identifiés"],
    toImprove: ["Suivi dans un tableur dispersé", "Quelques demandes par e-mail", "Historique d'attribution incomplet"],
    mainReco: "Centraliser le suivi des équipements dans l'outil de tickets et supprimer le tableur parallèle.",
    reportContext: "Les demandes de matériel transitent par un formulaire, des e-mails et un tableur de suivi avant traitement par l'IT.",
  },
  conges: {
    key: "conges", title: "Gestion des congés", icon: "CalendarDays", short: "Gestion des congés",
    subtitle: "Des échanges de données par e-mail subsistent là où un circuit centralisé suffirait.",
    objective: "Gérer les demandes et validations de congés.", volume: 540, baseConfiance: 68, potential: "moyen",
    sensitivity: "modérée", prestataire: false,
    entryActor: "Salarié", midActor: "Manager", endActor: "Ressources humaines",
    tools: ["Formulaire de congés", "Boîte e-mail", "Tableur planning", "SIRH"],
    dataItems: [
      { label: "Identité du salarié", category: "identité", sensitivity: "modérée" },
      { label: "Dates de congés", category: "RH", sensitivity: "modérée" },
      { label: "Solde de congés", category: "RH", sensitivity: "modérée" },
      { label: "Justificatif éventuel", category: "document", sensitivity: "élevée" },
      { label: "Statut de validation", category: "administratif", sensitivity: "faible" },
    ],
    works: ["Circuit de validation connu", "SIRH en place", "Managers identifiés"],
    toImprove: ["Demandes par e-mail", "Tableur planning parallèle", "Justificatifs peu protégés"],
    mainReco: "Faire passer toutes les demandes par le SIRH, supprimer les échanges par e-mail et protéger les justificatifs.",
    reportContext: "La gestion des congés mêle un formulaire, des e-mails et un tableur planning avant enregistrement dans le SIRH.",
  },
  generique: {
    key: "generique", title: "Processus interne", icon: "Workflow", short: "Processus interne",
    subtitle: "Des données circulent entre plusieurs outils avec des transferts à mieux maîtriser.",
    objective: "Traiter des demandes internes et en assurer le suivi.", volume: 300, baseConfiance: 70, potential: "moyen",
    sensitivity: "modérée", prestataire: false,
    entryActor: "Demandeur", midActor: "Gestionnaire", endActor: "Service concerné",
    tools: ["Formulaire", "Boîte e-mail", "Tableur de suivi", "Outil métier"],
    dataItems: [
      { label: "Identité du demandeur", category: "identité", sensitivity: "modérée" },
      { label: "Objet de la demande", category: "dossier", sensitivity: "modérée" },
      { label: "Pièce jointe", category: "document", sensitivity: "élevée" },
      { label: "Statut", category: "administratif", sensitivity: "faible" },
      { label: "Historique", category: "dossier", sensitivity: "modérée" },
    ],
    works: ["Demandes identifiables", "Acteurs connus", "Un suivi existe"],
    toImprove: ["Fichiers dispersés", "Transferts par e-mail", "Accès peu formalisés", "Conservation non définie"],
    mainReco: "Centraliser les demandes dans un outil unique, limiter les transferts manuels et définir des accès par rôle.",
    reportContext: "Le processus fait circuler des données entre un formulaire, des e-mails et un tableur avant traitement par le service concerné.",
  },
};

export const SCENARIO_LIST = (["reclamation", "onboarding", "factures", "materiel", "conges"] as ScenarioKey[]).map((k) => SCENARIOS[k]);

export const DATA_CATEGORIES = [
  { group: "Données d'identité", items: ["nom", "prénom", "e-mail", "téléphone", "adresse"] },
  { group: "Données administratives", items: ["numéro de dossier", "contrat", "facture", "justificatif", "historique"] },
  { group: "Données professionnelles", items: ["fonction", "équipe", "demandes internes", "matériel attribué", "planning"] },
  { group: "Données plus sensibles", items: ["situation personnelle", "informations financières", "documents justificatifs", "données RH", "informations confidentielles"] },
];

export const RULES = [
  "Les données sont-elles stockées dans un outil centralisé ?",
  "Les accès sont-ils clairement définis ?",
  "Les échanges par e-mail sont-ils fréquents ?",
  "Les données sont-elles partagées avec un prestataire ?",
  "Les durées de conservation sont-elles connues ?",
  "Les transferts sont-ils tracés ?",
  "Les utilisateurs savent-ils quelles données manipuler ?",
  "Une suppression ou un archivage est-il prévu ?",
  "Les fichiers sont-ils parfois copiés manuellement ?",
  "Les données sont-elles utilisées par un outil d'IA ?",
];

export const EXAMPLE_DESCRIPTION =
  "Lorsqu'un client envoie une réclamation via un formulaire ou par e-mail, le service client reçoit ses coordonnées, son numéro de dossier et le détail de sa demande. Un collaborateur copie ensuite ces informations dans un tableau Excel, puis les transfère au service concerné. Certains échanges passent par e-mail et le suivi final est difficile à retrouver.";
