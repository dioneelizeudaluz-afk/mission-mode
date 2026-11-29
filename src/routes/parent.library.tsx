import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Clock, Copy, Pencil, Plus, Search, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Card, DifficultyTag, XpPill } from "@/components/game/ui";
import { MissionForm } from "@/components/game/MissionForm";
import { useI18n } from "@/lib/i18n";
import { MAX_MISSIONS, useGame, type Difficulty } from "@/lib/game-store";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/parent/library")({
  head: () => pageHead("Mission library", "Create, edit and assign up to 60 custom missions."),
  component: Library,
});

function Library() {
  const { t, loc, lang } = useI18n();
  const g = useGame();
  const [q, setQ] = useState("");
  const [diff, setDiff] = useState<Difficulty | "all">("all");
  const [editing, setEditing] = useState<string | null>(null);
  const full = g.library.length >= MAX_MISSIONS;
  const list = g.library.filter((m) =>
    (diff === "all" || m.difficulty === diff) &&
    (loc(m.title) + " " + loc(m.desc)).toLowerCase().includes(q.toLowerCase()));
  const assignedIds = new Set(g.today.filter((a) => a.status !== "approved").map((a) => a.missionId));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <div className="min-w-0">
          <h1 className="truncate font-display text-3xl font-bold">{t("missionLibrary")}</h1>
          <p className="text-sm text-muted-foreground">{t("ofMax", { a: g.library.length, b: MAX_MISSIONS })}</p>
        </div>
        {full ? <span className="text-sm text-accent">{t("libraryFull")}</span> : (
          <Link to="/parent/create" className="inline-flex h-12 items-center gap-2 rounded-2xl bg-accent px-4 font-bold text-accent-foreground"><Plus className="size-5" /><span className="hidden sm:inline">{t("createMission")}</span></Link>
        )}
      </div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} aria-label={t("search")} className="h-14 w-full rounded-2xl border border-input bg-card pl-12 pr-4 text-lg outline-hidden focus:ring-2 focus:ring-ring" />
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(["all", "easy", "medium", "hard"] as const).map((d) => (
          <button key={d} type="button" onClick={() => setDiff(d)} className={cn("h-10 shrink-0 rounded-full px-5 font-semibold", diff === d ? "bg-primary shadow-glow" : "bg-muted")}>{t(d)}</button>
        ))}
      </div>
      {list.length === 0 && <p className="text-center text-muted-foreground">{t("noResults")}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((m) => editing === m.id ? (
          <Card key={m.id}>
            <MissionForm initial={{ title: loc(m.title), desc: loc(m.desc), minutes: m.minutes, xp: m.xp, difficulty: m.difficulty }} submitLabel={t("save")}
              onCancel={() => setEditing(null)}
              onSubmit={(d) => { g.upsertMission({ id: m.id, title: { ...m.title, [lang]: d.title }, desc: { ...m.desc, [lang]: d.desc }, minutes: d.minutes, xp: d.xp, difficulty: d.difficulty }); setEditing(null); }} />
          </Card>
        ) : (
          <Card key={m.id} className="flex flex-col">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
              <p className="truncate font-display text-xl font-bold">{loc(m.title)}</p>
              <DifficultyTag d={m.difficulty} />
            </div>
            <p className="mt-1 flex-1 text-muted-foreground">{loc(m.desc)}</p>
            <div className="mt-3 flex items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Clock className="size-4" />{m.minutes} {t("minutes")}</span>
              <XpPill xp={m.xp} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
              <button type="button" disabled={assignedIds.has(m.id)} onClick={() => { g.assignMission(m.id); toast.success(`${loc(m.title)} — ${t("assigned")}`); }}
                className="col-span-3 flex h-12 items-center justify-center gap-2 rounded-xl bg-primary font-bold disabled:bg-muted disabled:text-muted-foreground sm:col-span-1">
                <Send className="size-4" />{assignedIds.has(m.id) ? t("assigned") : t("assign")}
              </button>
              <IconBtn label={t("edit")} onClick={() => setEditing(m.id)}><Pencil className="size-4" /></IconBtn>
              <IconBtn label={t("duplicate")} disabled={full} onClick={() => g.duplicateMission(m.id)}><Copy className="size-4" /></IconBtn>
              <IconBtn label={t("delete")} onClick={() => g.deleteMission(m.id)} danger><Trash2 className="size-4" /></IconBtn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function IconBtn({ children, label, onClick, danger, disabled }: { children: React.ReactNode; label: string; onClick: () => void; danger?: boolean; disabled?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled}
      className={cn("flex h-12 items-center justify-center gap-1 rounded-xl bg-muted text-sm font-semibold disabled:opacity-40", danger && "text-destructive")}>
      {children}<span className="sm:hidden">{label}</span>
    </button>
  );
}
