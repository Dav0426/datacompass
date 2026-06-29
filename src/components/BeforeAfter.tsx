import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";
import { Sparkles, ArrowRight, Check, TrendingUp, TrendingDown, ArrowDown } from "lucide-react";
import type { BeforeAfter as BA } from "../lib/types";
import { Button } from "./ui";
import { cn } from "../lib/utils";

const BEFORE = ["Formulaire ou e-mail", "Boîte de réception", "Copie dans Excel", "Transfert au service", "Réponses dispersées", "Suivi difficile à retrouver"];
const AFTER = ["Formulaire sécurisé", "Dossier centralisé", "Routage automatique", "Droits d'accès par rôle", "Suivi unique du dossier", "Archivage / suppression selon règles"];

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [d, setD] = useState(value);
  useEffect(() => {
    const c = animate(d, value, { duration: 0.9, ease: "easeOut", onUpdate: (v) => setD(v) });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <>{Math.round(d)}{suffix}</>;
}

export function BeforeAfter({ ba }: { ba: BA }) {
  const [on, setOn] = useState(false);
  const cards = [
    { label: "Score de confiance", b: ba.confiance[0], a: ba.confiance[1], suffix: " / 100", up: true },
    { label: "Outils impliqués", b: ba.outils[0], a: ba.outils[1], suffix: "", up: false },
    { label: "Flux manuels", b: ba.fluxManuels[0], a: ba.fluxManuels[1], suffix: "", up: false },
    { label: "Données dupliquées", b: ba.doublons[0], a: ba.doublons[1], suffix: "", up: false },
    { label: "Risques prioritaires", b: ba.risques[0], a: ba.risques[1], suffix: "", up: false },
  ];

  return (
    <div>
      <div className="mb-5 flex justify-center">
        <Button variant="primary" size="lg" onClick={() => setOn((v) => !v)} className="group">
          <Sparkles className="h-5 w-5" /> {on ? "Revenir au flux actuel" : "Voir la transformation"} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c) => (
          <div key={c.label} className={cn("rounded-2xl border p-4 transition-colors", on ? "border-success/40 bg-success/5" : "border-line bg-surface")}>
            <div className="text-xs text-muted">{c.label}</div>
            <div className={cn("mt-1 text-2xl font-extrabold", on ? "text-success" : "text-ink")}><AnimatedNumber value={on ? c.a : c.b} suffix={c.suffix} /></div>
            {on && <div className="mt-1 flex items-center gap-1 text-xs text-success">{c.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}{c.up ? `+${c.a - c.b}` : `−${c.b - c.a}`}</div>}
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <div className="mb-3 flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-danger" /><h3 className="font-bold text-ink">Flux actuel</h3></div>
          <div className="space-y-2">
            {BEFORE.map((s, i) => (
              <div key={s}>
                <div className={cn("rounded-xl border border-danger/25 bg-danger/5 px-3 py-2 text-sm transition-all", on && "opacity-40 line-through")}>{s}</div>
                {i < BEFORE.length - 1 && <div className="flex justify-center text-muted/50"><ArrowDown className="h-3.5 w-3.5" /></div>}
              </div>
            ))}
          </div>
        </div>
        <div className={cn("rounded-2xl border p-5 transition-all", on ? "border-success/40 bg-success/5" : "border-line bg-surface")}>
          <div className="mb-3 flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-success" /><h3 className="font-bold text-ink">Flux optimisé</h3></div>
          {!on && <p className="mb-3 text-xs text-muted">Cliquez sur « Voir la transformation » pour révéler le flux cible.</p>}
          <div className="space-y-2">
            {AFTER.map((s, i) => (
              <div key={s}>
                <motion.div initial={false} animate={on ? { opacity: 1, x: 0 } : { opacity: 0.35, x: -4 }} transition={{ delay: on ? i * 0.07 : 0 }} className="flex items-center gap-2 rounded-xl border border-success/20 bg-success/5 px-3 py-2 text-sm">
                  <Check className="h-3.5 w-3.5 shrink-0 text-success" /><span className="text-ink">{s}</span>
                </motion.div>
                {i < AFTER.length - 1 && <div className="flex justify-center text-success/40"><ArrowDown className="h-3.5 w-3.5" /></div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-4 rounded-2xl border border-line bg-surface2/30 p-4 text-center text-sm text-muted">
        Le flux cible ne cherche pas à collecter plus de données : il vise à utiliser moins de copies, avec davantage de clarté, de traçabilité et de contrôle.
      </p>
    </div>
  );
}
