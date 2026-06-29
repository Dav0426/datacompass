import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Copy, Trash2, Download, ArrowRight, FolderKanban, Plus } from "lucide-react";
import { Card, Button, Badge, Input, Select, PageHeader } from "../components/ui";
import { loadMaps, deleteMap, upsertMap } from "../lib/storage";
import { uid, formatDate, download } from "../lib/utils";
import type { Analysis } from "../lib/types";

const statusTone = (s: string) => (s === "Maîtrisé" ? "success" : s === "Stable" ? "accent" : s === "Risque élevé" ? "danger" : "warning");

export default function Maps() {
  const nav = useNavigate();
  const [list, setList] = useState<Analysis[]>(() => loadMaps());
  const [q, setQ] = useState("");
  const [trust, setTrust] = useState("all");
  const [dept, setDept] = useState("all");
  const [risk, setRisk] = useState("all");
  const [sort, setSort] = useState("recent");

  const depts = useMemo(() => Array.from(new Set(list.map((m) => m.department))).filter(Boolean), [list]);
  const filtered = useMemo(() => {
    let r = list.filter((m) => {
      const mq = (m.title + m.department).toLowerCase().includes(q.toLowerCase());
      const mt = trust === "all" || (trust === "low" ? m.confiance < 66 : trust === "mid" ? m.confiance >= 66 && m.confiance < 80 : m.confiance >= 80);
      const md = dept === "all" || m.department === dept;
      const mr = risk === "all" || m.riskLevel === risk;
      return mq && mt && md && mr;
    });
    r = [...r].sort((x, y) => (sort === "trust" ? y.confiance - x.confiance : +new Date(y.createdAt) - +new Date(x.createdAt)));
    return r;
  }, [list, q, trust, dept, risk, sort]);

  const remove = (id: string) => setList(deleteMap(id));
  const duplicate = (m: Analysis) => setList(upsertMap({ ...m, id: uid(), title: `${m.title} (copie)`, createdAt: new Date().toISOString() }));
  const exportOne = (m: Analysis) => download(`${m.title.replace(/\s+/g, "-").toLowerCase()}.json`, JSON.stringify(m, null, 2));

  return (
    <div>
      <PageHeader title="Mes cartographies" subtitle="Retrouvez, ouvrez et gérez vos cartographies (stockées localement)."
        action={<Button variant="primary" onClick={() => nav("/nouvelle")}><Plus className="h-4 w-4" /> Nouvelle cartographie</Button>} />
      <Card className="mb-5 p-4">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="relative md:col-span-2"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher…" className="pl-9" /></div>
          <Select value={trust} onChange={(e) => setTrust(e.target.value)}><option value="all">Toute confiance</option><option value="low">Faible (&lt; 66)</option><option value="mid">Moyenne (66–79)</option><option value="high">Élevée (≥ 80)</option></Select>
          <Select value={dept} onChange={(e) => setDept(e.target.value)}><option value="all">Tous les départements</option>{depts.map((d) => <option key={d} value={d}>{d}</option>)}</Select>
          <Select value={risk} onChange={(e) => setRisk(e.target.value)}><option value="all">Tous les risques</option><option value="Faible">Faible</option><option value="Modéré">Modéré</option><option value="Élevé">Élevé</option></Select>
        </div>
        <div className="mt-3 flex items-center justify-between"><span className="text-xs text-muted">{filtered.length} cartographie(s)</span><Select value={sort} onChange={(e) => setSort(e.target.value)} className="h-9 w-auto"><option value="recent">Plus récentes</option><option value="trust">Confiance décroissante</option></Select></div>
      </Card>

      {filtered.length === 0 ? (
        <Card className="grid place-items-center p-16 text-center"><FolderKanban className="mb-3 h-10 w-10 text-muted/50" /><p className="text-muted">Aucune cartographie ne correspond à votre recherche.</p></Card>
      ) : (
        <div className="grid gap-3">
          {filtered.map((m) => (
            <Card key={m.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <button onClick={() => nav(`/cartographie/${m.id}`)} className="min-w-0 flex-1 rounded-lg text-left focus-ring">
                <div className="flex flex-wrap items-center gap-2"><h4 className="truncate font-semibold text-ink">{m.title}</h4><Badge tone={statusTone(m.status) as never}>{m.status}</Badge></div>
                <div className="mt-0.5 text-xs text-muted">{m.department} · {formatDate(m.createdAt)} · Confiance {m.confiance}/100 · {m.flowsCount} flux · {m.sensitiveCount} données sensibles</div>
              </button>
              <div className="flex items-center gap-1.5">
                <Button variant="ghost" size="sm" onClick={() => exportOne(m)} title="Exporter en JSON"><Download className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => duplicate(m)} title="Dupliquer"><Copy className="h-4 w-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => remove(m.id)} title="Supprimer" className="hover:text-danger"><Trash2 className="h-4 w-4" /></Button>
                <Button variant="secondary" size="sm" onClick={() => nav(`/cartographie/${m.id}`)}>Ouvrir <ArrowRight className="h-3.5 w-3.5" /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
