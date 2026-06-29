import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Wand2, Check, Sparkles, Database, Share2, ShieldAlert, Gauge, ListChecks } from "lucide-react";
import { Card, Button, Badge, Input, Textarea, Select, Field, Progress, DemoNote, LegalNote } from "../components/ui";
import { Icon } from "../components/Icon";
import { SCENARIO_LIST, SCENARIOS, DATA_CATEGORIES, RULES, EXAMPLE_DESCRIPTION } from "../data/scenarios";
import { detectScenario, buildAnalysis } from "../lib/engine";
import { upsertMap } from "../lib/storage";
import { cn } from "../lib/utils";
import type { DataCategoryChoice, Rules, ScenarioKey } from "../lib/types";

const CAT_LEVELS = ["non", "utilisée", "sensible", "très sensible"] as const;
const RULE_OPTS = ["Non", "Partiellement", "Oui"] as const;
const GEN_STEPS = [
  { label: "Identification des données", icon: Database },
  { label: "Cartographie des flux", icon: Share2 },
  { label: "Analyse des zones sensibles", icon: ShieldAlert },
  { label: "Évaluation de la confiance", icon: Gauge },
  { label: "Construction des recommandations", icon: Sparkles },
];

export default function NewMapping() {
  const nav = useNavigate();
  const [step, setStep] = useState(1);
  const [genStep, setGenStep] = useState(-1);

  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Relation client");
  const [objective, setObjective] = useState("");
  const [volume, setVolume] = useState(400);
  const [description, setDescription] = useState("");
  const [tools, setTools] = useState("Formulaire web, E-mail, Excel");
  const [difficulties, setDifficulties] = useState("");
  const [sensitiveData, setSensitiveData] = useState("Coordonnées, pièces justificatives");
  const [criticality, setCriticality] = useState("Modérée");
  const [scenario, setScenario] = useState<ScenarioKey>("generique");
  const [categories, setCategories] = useState<DataCategoryChoice>(() => Object.fromEntries(DATA_CATEGORIES.map((c) => [c.group, "utilisée"])));
  const [rules, setRules] = useState<Rules>(() => Object.fromEntries(RULES.map((_, i) => [`r${i + 1}`, "Partiellement"])) as Rules);

  useEffect(() => { if (description.trim().length > 12) setScenario(detectScenario(description)); }, [description]);

  function loadExample() {
    setName("Réclamations clients"); setDepartment("Relation client"); setObjective("Traiter les réclamations et en assurer le suivi.");
    setVolume(420); setDescription(EXAMPLE_DESCRIPTION); setTools("Formulaire web, Boîte e-mail, Tableau Excel, Outil de suivi");
    setSensitiveData("Coordonnées client, contenu de la réclamation, pièces justificatives");
  }

  function generate() {
    setGenStep(0);
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i >= GEN_STEPS.length) {
        clearInterval(timer);
        const a = buildAnalysis({ name, department, objective, volume, description, tools, difficulties, sensitiveData, criticality, scenario, categories, rules });
        upsertMap(a);
        setTimeout(() => nav(`/cartographie/${a.id}`), 450);
      } else setGenStep(i);
    }, 640);
  }

  if (genStep >= 0) {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Card className="w-full max-w-md p-8">
          <div className="mb-6 flex items-center gap-2 text-accent"><Sparkles className="h-5 w-5" /><h2 className="text-lg font-bold text-ink">Génération de la cartographie…</h2></div>
          <div className="space-y-3">
            {GEN_STEPS.map((g, i) => {
              const state = i < genStep ? "done" : i === genStep ? "active" : "todo";
              return (
                <motion.div key={g.label} animate={{ opacity: state === "todo" ? 0.4 : 1 }} className="flex items-center gap-3">
                  <span className={cn("grid h-9 w-9 place-items-center rounded-xl", state === "done" ? "bg-success/20 text-success" : state === "active" ? "bg-accent/20 text-accent" : "bg-surface2 text-muted")}>
                    {state === "done" ? <Check className="h-4 w-4" /> : <g.icon className={cn("h-4 w-4", state === "active" && "animate-pulse")} />}
                  </span>
                  <span className={cn("text-sm", state === "todo" ? "text-muted" : "text-ink")}>{g.label}</span>
                </motion.div>
              );
            })}
          </div>
          <Progress value={(genStep / GEN_STEPS.length) * 100} className="mt-6" />
        </Card>
      </div>
    );
  }

  const LABELS = ["Décrire le processus", "Scénario de référence", "Données utilisées", "Règles actuelles"];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6"><h1 className="text-2xl font-bold tracking-tight text-ink md:text-3xl">Nouvelle cartographie</h1><p className="mt-1 text-sm text-muted">Décrivez le processus, les données et les règles actuelles pour générer la carte des flux.</p></div>

      <div className="mb-6 flex items-center gap-2">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors", s <= step ? "bg-accent text-[#03201f]" : "bg-surface2 text-muted")}>{s}</span>
            <span className={cn("hidden text-xs lg:block", s === step ? "font-semibold text-ink" : "text-muted")}>{LABELS[s - 1]}</span>
            {s < 4 && <span className={cn("h-px flex-1", s < step ? "bg-accent" : "bg-line")} />}
          </div>
        ))}
      </div>

      <Card className="p-6">
        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between"><h2 className="font-bold text-ink">Décrire le processus</h2><Button variant="secondary" size="sm" onClick={loadExample}><Wand2 className="h-4 w-4" /> Charger un exemple</Button></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nom du processus"><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex : Réclamations clients" /></Field>
              <Field label="Département concerné"><Input value={department} onChange={(e) => setDepartment(e.target.value)} /></Field>
              <Field label="Objectif du processus"><Input value={objective} onChange={(e) => setObjective(e.target.value)} /></Field>
              <Field label="Dossiers / demandes par mois"><Input type="number" value={volume} onChange={(e) => setVolume(+e.target.value)} /></Field>
              <Field label="Outils actuellement utilisés"><Input value={tools} onChange={(e) => setTools(e.target.value)} /></Field>
              <Field label="Niveau de criticité"><Select value={criticality} onChange={(e) => setCriticality(e.target.value)}><option>Faible</option><option>Modérée</option><option>Élevée</option><option>Critique</option></Select></Field>
              <Field label="Difficultés observées"><Input value={difficulties} onChange={(e) => setDifficulties(e.target.value)} placeholder="Ex : suivi difficile" /></Field>
              <Field label="Données potentiellement sensibles"><Input value={sensitiveData} onChange={(e) => setSensitiveData(e.target.value)} /></Field>
            </div>
            <Field label="Description détaillée" hint="Le scénario de référence est détecté automatiquement.">
              <Textarea rows={5} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Décrivez le cheminement des données…" />
            </Field>
            {description.trim().length > 12 && <Badge tone="accent"><Sparkles className="h-3 w-3" /> Scénario détecté : {SCENARIOS[scenario].title}</Badge>}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="mb-1 font-bold text-ink">Choisir un scénario de référence</h2>
            <p className="mb-4 text-sm text-muted">Le scénario guide la cartographie. Le scénario suggéré est pré-sélectionné.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SCENARIO_LIST.map((s) => {
                const active = scenario === s.key;
                return (
                  <button key={s.key} onClick={() => setScenario(s.key)} className={cn("rounded-2xl border p-4 text-left transition-all focus-ring", active ? "border-accent bg-accent/10 shadow-glow" : "border-line bg-surface hover:border-accent/40")}>
                    <div className="mb-2 flex items-center justify-between"><span className={cn("grid h-10 w-10 place-items-center rounded-xl", active ? "bg-accent/20 text-accent" : "bg-surface2 text-muted")}><Icon name={s.icon} className="h-5 w-5" /></span>{active && <Check className="h-5 w-5 text-accent" />}</div>
                    <h3 className="font-semibold text-ink">{s.title}</h3>
                    <p className="mt-1 text-xs text-muted">{s.tools.length} outils · potentiel {s.potential}</p>
                    <div className="mt-3"><Badge tone={s.sensitivity === "très élevée" || s.sensitivity === "élevée" ? "danger" : s.sensitivity === "modérée" ? "warning" : "success"}>Sensibilité {s.sensitivity}</Badge></div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-bold text-ink">Décrire les données utilisées</h2>
            <p className="text-sm text-muted">Pour chaque catégorie, indiquez le niveau d'utilisation et de sensibilité.</p>
            {DATA_CATEGORIES.map((c) => (
              <div key={c.group} className="rounded-xl border border-line bg-surface2/30 p-4">
                <div className="mb-1 font-medium text-ink">{c.group}</div>
                <div className="mb-3 text-xs text-muted">{c.items.join(" · ")}</div>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {CAT_LEVELS.map((lvl) => {
                    const on = categories[c.group] === lvl;
                    return <button key={lvl} onClick={() => setCategories((s) => ({ ...s, [c.group]: lvl }))} className={cn("rounded-lg border px-2 py-2 text-center text-xs capitalize transition-all focus-ring", on ? "border-accent bg-accent/15 text-ink font-semibold" : "border-line text-muted hover:text-ink")}>{lvl}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="font-bold text-ink">Définir les règles actuelles</h2>
            <p className="text-sm text-muted">Vos réponses modifient réellement les scores de confiance et de gouvernance.</p>
            <div className="space-y-2.5">
              {RULES.map((qq, i) => {
                const key = `r${i + 1}`;
                return (
                  <div key={key} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface2/30 p-3">
                    <span className="flex-1 text-sm text-ink">{i + 1}. {qq}</span>
                    <div className="flex gap-1.5">
                      {RULE_OPTS.map((o) => {
                        const on = rules[key] === o;
                        return <button key={o} onClick={() => setRules((s) => ({ ...s, [key]: o }))} className={cn("rounded-lg border px-3 py-1.5 text-xs transition-all focus-ring", on ? "border-accent bg-accent/15 text-ink font-semibold" : "border-line text-muted hover:text-ink")}>{o}</button>;
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            <DemoNote /><LegalNote />
          </div>
        )}

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
          <Button variant="ghost" onClick={() => (step > 1 ? setStep(step - 1) : nav("/"))}><ArrowLeft className="h-4 w-4" /> {step > 1 ? "Précédent" : "Annuler"}</Button>
          {step < 4 ? <Button variant="primary" onClick={() => setStep(step + 1)}>Continuer <ArrowRight className="h-4 w-4" /></Button> : <Button variant="primary" onClick={generate}><ListChecks className="h-4 w-4" /> Générer la cartographie</Button>}
        </div>
      </Card>
    </div>
  );
}
