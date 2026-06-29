import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Save, Copy, Download, Plus, Compass, Share2, Database, Wrench, ShieldAlert, TrendingUp,
  Lightbulb, Printer, CheckCircle2, ThumbsUp, AlertTriangle, Zap,
} from "lucide-react";
import { Card, Button, Badge, Tabs, TabsList, TabTrigger, TabPanel, DemoNote, LegalNote } from "../components/ui";
import { Gauge, RadarBlock } from "../components/Charts";
import { FlowMap } from "../components/FlowMap";
import { RiskMatrix } from "../components/RiskMatrix";
import { BeforeAfter } from "../components/BeforeAfter";
import { Roadmap } from "../components/Roadmap";
import { getMap, upsertMap } from "../lib/storage";
import { uid, formatDate } from "../lib/utils";
// formatDate used in report header
import type { Analysis, Sensitivity } from "../lib/types";

const sensTone = (s: Sensitivity) => (s === "très élevée" || s === "élevée" ? "danger" : s === "modérée" ? "warning" : "success");
const riskTone = (r: string) => (r === "Élevé" ? "danger" : r === "Modéré" ? "warning" : "success");
const traceTone = (t: string) => (t === "faible" ? "danger" : t === "moyenne" ? "warning" : "success");

export default function Result() {
  const { id } = useParams();
  const nav = useNavigate();
  const [e] = useState<Analysis | undefined>(() => (id ? getMap(id) : undefined));
  const [tab, setTab] = useState("synthese");
  const [toast, setToast] = useState("");

  if (!e) {
    return <Card className="grid place-items-center p-16 text-center"><p className="text-muted">Cartographie introuvable.</p><Button variant="primary" className="mt-4" onClick={() => nav("/nouvelle")}>Lancer une cartographie</Button></Card>;
  }

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(""), 2200); };
  const save = () => { upsertMap(e); flash("Cartographie enregistrée ✓"); };
  const duplicate = () => { const copy: Analysis = { ...e, id: uid(), title: `${e.title} (copie)`, createdAt: new Date().toISOString() }; upsertMap(copy); nav(`/cartographie/${copy.id}`); };

  const synth = [
    { label: "Score de confiance", value: `${e.confiance} / 100`, icon: Compass, tone: e.confiance < 66 ? "danger" : e.confiance < 78 ? "warning" : "success" },
    { label: "Flux analysés", value: `${e.flowsCount}`, icon: Share2, tone: "accent" },
    { label: "Données sensibles détectées", value: `${e.sensitiveCount}`, icon: Database, tone: "warning" },
    { label: "Outils impliqués", value: `${e.toolsCount}`, icon: Wrench, tone: "accent" },
    { label: "Risques prioritaires", value: `${e.prioRisks}`, icon: ShieldAlert, tone: "danger" },
    { label: "Potentiel d'amélioration", value: e.potential, icon: TrendingUp, tone: "violet" },
  ] as const;

  return (
    <div className="space-y-6">
      {toast && <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border border-success/40 bg-success/15 px-4 py-2.5 text-sm font-medium text-success shadow-card animate-in">{toast}</div>}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-accent">Cartographie terminée</div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink md:text-3xl">{e.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">{e.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone={e.riskLevel === "Élevé" ? "danger" : "warning"}>Risque à traiter</Badge>
            <Badge tone="accent">Centralisation recommandée</Badge>
            <Badge tone="violet">Données sensibles à surveiller</Badge>
            <Badge>{e.department}</Badge>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => setTab("rapport")}><Download className="h-4 w-4" /> Exporter le rapport</Button>
          <Button variant="secondary" size="sm" onClick={save}><Save className="h-4 w-4" /> Enregistrer</Button>
          <Button variant="secondary" size="sm" onClick={duplicate}><Copy className="h-4 w-4" /> Dupliquer</Button>
          <Button variant="outline" size="sm" onClick={() => nav("/nouvelle")}><Plus className="h-4 w-4" /> Nouvelle</Button>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabTrigger value="synthese">Synthèse</TabTrigger>
          <TabTrigger value="flux">Carte des flux</TabTrigger>
          <TabTrigger value="donnees">Données et risques</TabTrigger>
          <TabTrigger value="avant-apres">Avant / Après</TabTrigger>
          <TabTrigger value="plan">Plan d'action</TabTrigger>
          <TabTrigger value="rapport">Rapport</TabTrigger>
        </TabsList>

        <div className="mt-5">
          <TabPanel value="synthese">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {synth.map((c) => (
                <Card key={c.label} className="p-5">
                  <div className="flex items-center justify-between"><span className="text-sm text-muted">{c.label}</span><c.icon className={`h-4 w-4 text-${c.tone}`} /></div>
                  <div className="mt-2 text-2xl font-extrabold capitalize text-ink">{c.value}</div>
                </Card>
              ))}
            </div>
            <Card className="mt-4 border-accent/30 bg-accent/5 p-5">
              <div className="mb-1 flex items-center gap-2 text-accent"><Lightbulb className="h-5 w-5" /><h3 className="font-bold text-ink">Recommandation principale</h3></div>
              <p className="text-sm leading-relaxed text-muted">{e.mainReco}</p>
            </Card>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Card className="p-5"><h3 className="mb-1 font-bold text-ink">Niveau global de confiance numérique</h3><p className="mb-2 text-xs text-muted">{e.hypothesisNote}</p><Gauge value={e.confiance} /></Card>
              <Card className="p-5"><h3 className="mb-3 font-bold text-ink">Dimensions de la gouvernance</h3><RadarBlock data={e.radar} /></Card>
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <Card className="border-success/20 p-5"><div className="mb-2 flex items-center gap-2 text-success"><ThumbsUp className="h-5 w-5" /><h3 className="font-bold text-ink">Ce qui fonctionne déjà</h3></div><ul className="space-y-1.5">{e.works.map((w) => <li key={w} className="flex gap-2 text-sm text-muted"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{w}</li>)}</ul></Card>
              <Card className="border-warning/20 p-5"><div className="mb-2 flex items-center gap-2 text-warning"><AlertTriangle className="h-5 w-5" /><h3 className="font-bold text-ink">Ce qui doit être amélioré</h3></div><ul className="space-y-1.5">{e.toImprove.map((w) => <li key={w} className="flex gap-2 text-sm text-muted"><span className="mt-0.5 text-warning">!</span>{w}</li>)}</ul></Card>
            </div>
            <DemoNote className="mt-4 text-center" />
          </TabPanel>

          <TabPanel value="flux">
            <FlowMap graph={e.graph} />
            <LegalNote className="mt-3 text-center" />
          </TabPanel>

          <TabPanel value="donnees">
            <h3 className="mb-3 font-bold text-ink">Données identifiées</h3>
            <Card className="overflow-x-auto p-0">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="border-b border-line text-xs uppercase tracking-wide text-muted">
                  <tr>{["Donnée", "Catégorie", "Sensibilité", "Outil", "Accès", "Traçabilité", "Conservation", "Risque", "Action recommandée"].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {e.dataRows.map((r) => (
                    <tr key={r.data} className="border-b border-line/60 last:border-0">
                      <td className="px-4 py-3 font-medium text-ink">{r.data}</td>
                      <td className="px-4 py-3 capitalize text-muted">{r.category}</td>
                      <td className="px-4 py-3"><Badge tone={sensTone(r.sensitivity) as never} className="capitalize">{r.sensitivity}</Badge></td>
                      <td className="px-4 py-3 text-muted">{r.tool}</td>
                      <td className="px-4 py-3 text-muted">{r.access}</td>
                      <td className="px-4 py-3"><Badge tone={traceTone(r.traceability) as never} className="capitalize">{r.traceability}</Badge></td>
                      <td className="px-4 py-3 text-muted">{r.retention}</td>
                      <td className="px-4 py-3"><Badge tone={riskTone(r.risk) as never}>{r.risk}</Badge></td>
                      <td className="px-4 py-3 text-muted">{r.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <h3 className="mb-3 mt-6 font-bold text-ink">Matrice des risques</h3>
            <RiskMatrix risks={e.risks} />

            <Card className="mt-4 p-5">
              <div className="mb-3 flex items-center gap-2"><Zap className="h-5 w-5 text-accent" /><h3 className="font-bold text-ink">Recommandations rapides</h3></div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{e.quickRecos.map((q) => <span key={q} className="flex items-center gap-2 rounded-xl border border-line bg-surface2/30 px-3 py-2 text-sm text-muted"><CheckCircle2 className="h-4 w-4 text-success" />{q}</span>)}</div>
            </Card>
            <LegalNote className="mt-4 text-center" />
          </TabPanel>

          <TabPanel value="avant-apres"><BeforeAfter ba={e.beforeAfter} /></TabPanel>

          <TabPanel value="plan">
            <h3 className="mb-4 font-bold text-ink">Plan d'action 30 / 60 / 90 jours</h3>
            <Roadmap phases={e.roadmap} />
            <Card className="mt-4 p-5">
              <h3 className="mb-3 font-bold text-ink">Indicateurs à suivre</h3>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{e.indicators.map((s) => <span key={s} className="flex items-center gap-2 rounded-xl border border-line bg-surface2/30 px-3 py-2 text-sm text-muted"><CheckCircle2 className="h-4 w-4 text-success" />{s}</span>)}</div>
            </Card>
          </TabPanel>

          <TabPanel value="rapport">
            <div className="mb-4 flex justify-end"><Button variant="primary" size="sm" onClick={() => window.print()}><Printer className="h-4 w-4" /> Imprimer / Exporter en PDF</Button></div>
            <Card className="p-0">
              <div id="print-report" className="space-y-6 p-7 md:p-10">
                <header className="border-b border-line pb-4">
                  <div className="flex items-center gap-2 text-accent"><Compass className="h-4 w-4" /><span className="text-xs font-semibold uppercase tracking-widest">DataCompass · Data Flow &amp; Trust Studio</span></div>
                  <h2 className="mt-2 text-2xl font-extrabold text-ink">Rapport de cartographie et de confiance des données</h2>
                  <p className="text-sm text-muted">{e.title} · {e.department} · {formatDate(e.createdAt)}</p>
                </header>
                <Section title="Contexte">{e.reportContext}</Section>
                <Section title="Processus analysé">{e.title} — {e.objective} (~{e.volume} dossiers/mois).</Section>
                <List title="Données identifiées" items={e.dataRows.map((r) => `${r.data} — ${r.category}, sensibilité ${r.sensitivity}`)} />
                <Section title="Acteurs et outils">{e.graph.nodes.filter((n) => n.kind === "acteur").map((n) => n.label).join(", ")} · Outils : {e.graph.nodes.filter((n) => n.kind === "outil").map((n) => n.label).join(", ")}.</Section>
                <Section title="Carte des flux">{e.flowsCount} flux analysés entre {e.toolsCount} outils, dont plusieurs transferts manuels à fiabiliser (voir onglet Carte des flux).</Section>
                <List title="Risques principaux" items={e.risks.slice(0, 5).map((r) => `${r.title} — ${r.action}`)} />
                <div><H3>Score de confiance</H3><p className="text-sm text-muted">Score global : <b className="text-ink">{e.confiance}/100</b> · Traçabilité {e.scores.tracabilite} · Accès {e.scores.acces} · Gouvernance {e.scores.gouvernance}. {e.hypothesisNote}</p></div>
                <Section title="Recommandations">{e.mainReco}</Section>
                <List title="Flux cible" items={["Source unique et dossier centralisé", "Routage automatique", "Droits d'accès par rôle", "Suivi unique du dossier", "Conservation contrôlée"]} />
                <div><H3>Feuille de route</H3><ul className="space-y-1.5 text-sm text-muted">{e.roadmap.map((p) => <li key={p.range}><b className="text-ink">{p.range} :</b> {p.goal} — {p.actions.slice(0, 2).join(", ")}…</li>)}</ul></div>
                <List title="Indicateurs de suivi" items={e.indicators} />
                <Section title="Limites du mode démonstration">Les cartes, scores et recommandations sont générés localement à partir de scénarios et d'hypothèses pédagogiques, sans donnée réelle.</Section>
                <div className="rounded-xl border border-warning/30 bg-warning/5 p-3 text-[12px] text-muted"><b className="text-ink">Avertissement :</b> ce prototype ne constitue pas un audit juridique, de conformité, de protection des données ou de cybersécurité. Il ne remplace pas l'avis de spécialistes.</div>
              </div>
            </Card>
          </TabPanel>
        </div>
      </Tabs>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) { return <div><H3>{title}</H3><p className="text-sm leading-relaxed text-muted">{children}</p></div>; }
function H3({ children }: { children: React.ReactNode }) { return <h3 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-accent">{children}</h3>; }
function List({ title, items }: { title: string; items: string[] }) { return <div><H3>{title}</H3><ul className="space-y-1 text-sm text-muted">{items.map((i) => <li key={i} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />{i}</li>)}</ul></div>; }
