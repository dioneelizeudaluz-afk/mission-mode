import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Info, Sparkles, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { Astronaut, Card, DifficultyTag, XpPill } from "@/components/game/ui";
import { MissionForm } from "@/components/game/MissionForm";
import { useI18n } from "@/lib/i18n";
import { MAX_MISSIONS, useGame } from "@/lib/game-store";
import { suggestMission, type Suggestion } from "@/lib/mission-suggest";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/parent/create")({
  head: () => pageHead("Create mission", "Describe a task and get a child-friendly mission."),
  component: CreateMission,
});

function CreateMission() {
  const { t, lang } = useI18n();
  const g = useGame();
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [s, setS] = useState<Suggestion | null>(null);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (!thinking) return;
    const id = setTimeout(() => { setS(suggestMission(input || t("createExample"), lang)); setThinking(false); }, 1400);
    return () => clearTimeout(id);
  }, [thinking, input, lang, t]);

  const approve = (d: Suggestion) => {
    if (g.library.length >= MAX_MISSIONS) { toast.error(t("libraryFull")); return; }
    g.upsertMission({ title: { [lang]: d.title }, desc: { [lang]: d.desc }, minutes: d.minutes, xp: d.xp, difficulty: d.difficulty });
    toast.success(t("missionSaved"));
    navigate({ to: "/parent/library" });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="font-display text-3xl font-bold">{t("createMission")}</h1>
      <Card>
        <label htmlFor="ask" className="font-display text-xl font-semibold">{t("createPrompt")}</label>
        <textarea id="ask" rows={3} value={input} onChange={(e) => setInput(e.target.value)} placeholder={t("createExample")}
          className="mt-3 w-full rounded-2xl border border-input bg-background/60 p-4 text-lg outline-hidden focus:ring-2 focus:ring-ring" />
        <button type="button" disabled={thinking} onClick={() => { setS(null); setEditing(false); setThinking(true); }}
          className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-primary font-display text-lg font-bold shadow-glow disabled:opacity-60">
          <Wand2 className="size-5" />{t("generate")}
        </button>
        <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground"><Info className="mt-0.5 size-4 shrink-0" />{t("demoNote")}</p>
      </Card>

      {thinking && (
        <Card className="flex items-center gap-4">
          <Astronaut variant={g.child.avatar} className="size-20 animate-float" />
          <p className="flex items-center gap-2 font-display text-lg"><Sparkles className="size-5 animate-pulse text-gold" />{t("generating")}</p>
        </Card>
      )}

      {s && !thinking && (
        <Card className="animate-pop border-primary/50">
          <p className="text-sm font-bold uppercase tracking-widest text-accent">{t("suggestedMission")}</p>
          {editing ? (
            <div className="mt-3">
              <MissionForm initial={s} submitLabel={t("approveMission")} onCancel={() => setEditing(false)} onSubmit={(d) => approve(d)} />
            </div>
          ) : (
            <>
              <h2 className="mt-2 font-display text-3xl font-bold">{s.title}</h2>
              <p className="mt-2 text-lg text-muted-foreground">{s.desc}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-muted px-3 py-1 text-sm font-semibold">{s.minutes} {t("minutes")}</span>
                <XpPill xp={s.xp} />
                <DifficultyTag d={s.difficulty} />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setEditing(true)} className="h-14 rounded-2xl bg-muted font-display text-lg font-semibold">{t("edit")}</button>
                <button type="button" onClick={() => approve(s)} className="h-14 rounded-2xl bg-success font-display text-lg font-bold text-success-foreground">{t("approveMission")}</button>
              </div>
            </>
          )}
        </Card>
      )}
    </div>
  );
}
