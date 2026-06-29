import type { Analysis } from "./types";
import { SEED_ANALYSES } from "../data/demo";

const KEY = "datacompass.maps.v1";

export function loadMaps(): Analysis[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) { localStorage.setItem(KEY, JSON.stringify(SEED_ANALYSES)); return SEED_ANALYSES; }
    return JSON.parse(raw) as Analysis[];
  } catch { return SEED_ANALYSES; }
}
export function saveMaps(list: Analysis[]): void { localStorage.setItem(KEY, JSON.stringify(list)); }
export function upsertMap(a: Analysis): Analysis[] {
  const list = loadMaps();
  const idx = list.findIndex((x) => x.id === a.id);
  if (idx >= 0) list[idx] = a; else list.unshift(a);
  saveMaps(list); return list;
}
export function deleteMap(id: string): Analysis[] {
  const list = loadMaps().filter((x) => x.id !== id);
  saveMaps(list); return list;
}
export function getMap(id: string): Analysis | undefined { return loadMaps().find((x) => x.id === id); }
export function resetDemo(): Analysis[] { saveMaps(SEED_ANALYSES); return SEED_ANALYSES; }
export function exportJSON(): string { return JSON.stringify(loadMaps(), null, 2); }
export function importJSON(raw: string): { ok: boolean; count: number; error?: string } {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return { ok: false, count: 0, error: "Le fichier doit contenir une liste de cartographies." };
    const valid = data.filter((x) => x && typeof x.id === "string" && typeof x.title === "string" && x.graph);
    if (valid.length === 0) return { ok: false, count: 0, error: "Aucune cartographie valide trouvée." };
    saveMaps(valid as Analysis[]);
    return { ok: true, count: valid.length };
  } catch { return { ok: false, count: 0, error: "Fichier JSON invalide." }; }
}
