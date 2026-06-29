# DataCompass — Data Flow & Trust Studio

**L'outil de cartographie et de gouvernance des flux de données.**

DataCompass aide une entreprise à cartographier les données qui circulent dans un processus, à
repérer les zones sensibles, à identifier les risques de gouvernance et à proposer un plan
d'amélioration clair.

> 🧪 **Prototype indépendant**, présenté comme une démonstration. Les cartes, scores et
> recommandations sont **générés localement** à partir de scénarios et d'hypothèses pédagogiques —
> aucune API payante, aucune clé, aucun serveur externe, aucune donnée réelle.
>
> ⚠️ DataCompass **ne garantit aucune conformité juridique ou RGPD**. Cette analyse est un support
> de réflexion : elle ne remplace pas une analyse de conformité, de sécurité ou de protection des
> données réalisée par des spécialistes.

---

## ✨ Fonctionnalités

- **Vue d'ensemble** : KPIs, alerte prioritaire, confiance par processus, cartographies récentes, actions prioritaires.
- **Nouvelle cartographie** : parcours guidé en 4 étapes (processus → scénario → données → règles actuelles) + animation de génération.
- **Moteur d'analyse local** : détection du scénario par mots-clés ; génération des acteurs, outils, données, flux, 7 scores de gouvernance, risques et recommandations.
- **Résultat** en 6 onglets :
  - **Synthèse** (6 indicateurs, recommandation, jauge, radar, points forts / faibles) ;
  - **Carte des flux** : graphe **interactif (React Flow)** avec filtres, mise en évidence des zones à risque, et panneau de détail par nœud ;
  - **Données et risques** : tableau des données (sensibilité, accès, traçabilité, conservation) + matrice de risques + recommandations rapides ;
  - **Avant / Après** : flux actuel vs flux cible avec transformation animée ;
  - **Plan d'action** 30 / 60 / 90 jours + indicateurs à suivre ;
  - **Rapport** de direction imprimable / exportable en PDF.
- **Mes cartographies** (recherche, filtres, CRUD, export JSON, LocalStorage), **Flux de données** (réseau global filtrable), **Cas de démonstration** (5), **Insights**, **Données responsables**, **Paramètres**.

## 🛠️ Technologies

React · TypeScript · Vite · Tailwind CSS · lucide-react · Recharts · Framer Motion ·
**@xyflow/react (React Flow)** pour les schémas interactifs · LocalStorage. Composants d'interface
maison dans le style shadcn/ui.

## 🚀 Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## ⚠️ Limites du mode démonstration

- Les cartes, scores et recommandations sont des **estimations pédagogiques** générées localement, sans donnée réelle.
- Aucune connexion à un système d'information ; aucune donnée personnelle traitée.

## ⚖️ Limites conformité & RGPD

DataCompass **ne constitue pas** un audit juridique, de conformité, de protection des données ou de
cybersécurité. Il ne remplace ni un DPO, ni un conseil juridique, ni un test de sécurité, et ne doit
pas être utilisé seul pour une décision à risque.

## 🔭 Évolutions possibles (version réelle)

- Connecter de vrais outils de gouvernance (data catalog, registre des traitements).
- Brancher une API IA pour analyser des descriptions de processus en langage naturel.
- Ajouter des connecteurs métiers (CRM, SIRH, ERP) en lecture pour cartographier les flux réels.

---

### Phrase pour CV

« Conception d'un prototype de cartographie des flux de données permettant d'identifier les zones
sensibles, visualiser les risques de gouvernance et proposer une feuille de route de transformation
digitale responsable. »

_Prototype réalisé dans un cadre pédagogique (recherche d'alternance en transformation digitale)._
