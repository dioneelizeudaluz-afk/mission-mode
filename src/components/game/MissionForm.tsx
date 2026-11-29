import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import type { Difficulty } from "@/lib/game-store";
import { cn } from "@/lib/utils";

export interface MissionDraft { title: string; desc: string; minutes: number; xp: number; difficulty: Difficulty }

const field = "w-full rounded-2xl border border-input bg-background/60 px-4 py-3 outline-hidden focus:ring-2 focus:ring-ring";

export function MissionForm({ initial, submitLabel, onSubmit, onCancel }: {
  initial: MissionDraft; submitLabel: string; onSubmit: (d: MissionDraft) => void; onCancel?: () => void;
}) {
  const { t } = useI18n();
  const [d, setD] = useState(initial);
  const set = <K extends keyof MissionDraft>(k: K, v: MissionDraft[K]) => setD((p) => ({ ...p, [k]: v }));
  return (
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (d.title.trim()) onSubmit({ ...d, title: d.title.trim(), desc: d.desc.trim() }); }}>
      <label className="block"><span className="mb-1 block text-sm font-semibold">{t("title")}</span>
        <input className={cn(field, "font-display text-lg")} value={d.title} maxLength={50} required onChange={(e) => set("title", e.target.value)} /></label>
      <label className="block"><span className="mb-1 block text-sm font-semibold">{t("description")}</span>
        <textarea className={field} rows={3} value={d.desc} maxLength={240} onChange={(e) => set("desc", e.target.value)} /></label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block"><span className="mb-1 block text-sm font-semibold">{t("duration")}</span>
          <input type="number" min={1} max={120} className={field} value={d.minutes} onChange={(e) => set("minutes", Math.max(1, Number(e.target.value)))} /></label>
        <label className="block"><span className="mb-1 block text-sm font-semibold">XP</span>
          <input type="number" min={1} max={500} className={field} value={d.xp} onChange={(e) => set("xp", Math.max(1, Number(e.target.value)))} /></label>
      </div>
      <div>
        <span className="mb-1 block text-sm font-semibold">{t("difficulty")}</span>
        <div className="grid grid-cols-3 gap-2">
          {(["easy", "medium", "hard"] as const).map((x) => (
            <button key={x} type="button" onClick={() => set("difficulty", x)} className={cn("h-12 rounded-xl font-semibold", d.difficulty === x ? "bg-primary shadow-glow" : "bg-muted")}>{t(x)}</button>
          ))}
        </div>
      </div>
      <div className="flex gap-2 pt-2">
        {onCancel && <button type="button" onClick={onCancel} className="h-14 flex-1 rounded-2xl bg-muted font-display text-lg font-semibold">{t("cancel")}</button>}
        <button type="submit" className="h-14 flex-1 rounded-2xl bg-success font-display text-lg font-bold text-success-foreground">{submitLabel}</button>
      </div>
    </form>
  );
}
