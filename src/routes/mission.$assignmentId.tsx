import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Hourglass, Pause, Play, X } from "lucide-react";
import spaceBg from "@/assets/space-bg.jpg";
import { Astronaut, Card, Stars, XpPill } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/mission/$assignmentId")({
  head: () => pageHead("Active mission", "Beat the timer and complete your mission."),
  component: ActiveMission,
});

const R = 120;
const C = 2 * Math.PI * R;

function ActiveMission() {
  const { assignmentId } = Route.useParams();
  const { t, loc } = useI18n();
  const g = useGame();
  const a = g.today.find((x) => x.id === assignmentId);
  const m = a && g.missionById(a.missionId);
  const total = m && a ? (m.minutes + a.extraMinutes) * 60 : 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(true);
  const [finished, setFinished] = useState(a?.status === "pending");

  useEffect(() => {
    if (a && (a.status === "todo" || a.status === "retry")) g.startMission(a.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [a?.id]);

  useEffect(() => {
    if (!running || finished || left <= 0) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running, finished, left]);

  if (!a || !m) {
    return (
      <div className="space-bg grid min-h-screen place-items-center p-6 text-center">
        <div><Astronaut className="mx-auto w-40" /><p className="mt-3 text-lg">{t("noMissions")}</p>
          <Link to="/play" className="mt-4 inline-flex h-12 items-center rounded-2xl bg-primary px-6 font-bold">{t("backToBase")}</Link></div>
      </div>
    );
  }

  const done = () => { g.completeMission(a.id); setFinished(true); };
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const frac = left / total;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <img src={spaceBg} alt="" width={1024} height={1536} className="absolute inset-0 size-full object-cover" />
      <Stars />
      <div className="relative mx-auto flex min-h-screen max-w-lg flex-col px-5 py-5">
        <div className="flex items-center justify-between">
          <Link to="/play" aria-label={t("backToBase")} className="grid size-11 place-items-center rounded-full bg-card/70 backdrop-blur-md"><X className="size-5" /></Link>
          <XpPill xp={`+${m.xp}`} className="text-base" />
        </div>

        {finished ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-success/30 blur-3xl" />
              <Astronaut variant={g.child.avatar} priority className="relative w-56 animate-pop" />
            </div>
            <h1 className="mt-4 animate-pop font-display text-4xl font-bold text-success">{t("missionComplete")}</h1>
            <p className="mt-3 max-w-xs text-lg">{t("completeMsg")}</p>
            <Card className="mt-6 grid w-full grid-cols-2 gap-3 p-4">
              <div><p className="text-xs font-bold text-muted-foreground">{t("xpPending")}</p><p className="font-display text-2xl font-bold text-gold">+{m.xp}</p></div>
              <div><p className="text-xs font-bold text-muted-foreground">{t("parentApproval")}</p><p className="inline-flex items-center gap-1 font-display text-xl font-bold text-accent"><Hourglass className="size-5" />{t("pending")}</p></div>
            </Card>
            <Link to="/play" className="mt-6 flex h-16 w-full items-center justify-center rounded-2xl bg-primary font-display text-xl font-bold shadow-glow">{t("backToBase")}</Link>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center pt-4 text-center">
            <h1 className="font-display text-4xl font-bold">{loc(m.title)}</h1>
            <p className="mt-1 text-xs font-bold uppercase tracking-widest text-accent">{t("instructions")}</p>
            <p className="mt-1 text-lg text-muted-foreground">{loc(m.desc)}</p>

            <div className="relative my-8 size-72">
              <svg viewBox="0 0 280 280" className="size-full -rotate-90">
                <circle cx="140" cy="140" r={R} className="fill-card/60 stroke-muted" strokeWidth="18" />
                <circle cx="140" cy="140" r={R} fill="none" strokeWidth="18" strokeLinecap="round"
                  className={left === 0 ? "stroke-gold" : "stroke-accent"} strokeDasharray={C} strokeDashoffset={C * (1 - frac)}
                  style={{ transition: "stroke-dashoffset 1s linear", filter: "drop-shadow(0 0 10px var(--accent))" }} />
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div>
                  <p className="font-display text-6xl font-bold tabular-nums">{mm}:{ss}</p>
                  {!running && <p className="font-bold text-muted-foreground">{t("pause")}</p>}
                </div>
              </div>
            </div>
            {left === 0 && <p className="-mt-4 mb-4 font-semibold text-gold">{t("timeUp")}</p>}

            <div className="mt-auto grid w-full grid-cols-[auto_1fr] gap-3">
              <button type="button" onClick={() => setRunning((r) => !r)} aria-label={running ? t("pause") : t("resume")}
                className="grid size-20 place-items-center rounded-3xl bg-card/80 backdrop-blur-md">
                {running ? <Pause className="size-8" /> : <Play className="size-8" fill="currentColor" />}
              </button>
              <button type="button" onClick={done} className="h-20 rounded-3xl bg-success font-display text-3xl font-bold text-success-foreground shadow-[0_0_40px_-8px_var(--success)] transition-transform active:scale-95">
                {t("imDone")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
