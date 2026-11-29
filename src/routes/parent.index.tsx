import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ChevronRight, Hourglass, Plus } from "lucide-react";
import bicycle from "@/assets/bicycle.png";
import { Astronaut, Bar, Card, DifficultyTag, LangSelect, XpPill } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { levelFromXp, levelProgress, rewardProgress } from "@/lib/game-logic";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/parent/")({
  head: () => pageHead("Parent dashboard", "Manage missions, approvals and rewards."),
  component: ParentDashboard,
});

function ParentDashboard() {
  const { t, loc } = useI18n();
  const g = useGame();
  const lp = levelProgress(g.xp);
  const pending = g.today.filter((a) => a.status === "pending");
  const done = g.today.filter((a) => a.status === "approved");
  return (
    <div className="space-y-5">
      <div className="sm:hidden"><LangSelect /></div>
      <h1 className="font-display text-3xl font-bold">{t("welcomeBack")}</h1>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="flex items-center gap-4 md:col-span-2">
          <Astronaut variant={g.child.avatar} className="size-24 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-display text-2xl font-bold">{g.child.name} <span className="text-base font-medium text-muted-foreground">· {g.child.age}</span></p>
            <p className="text-sm text-muted-foreground">{t("level")} {levelFromXp(g.xp)} · {g.xp} {t("xpEarned")}</p>
            <Bar pct={lp.pct} className="mt-3" />
            <p className="mt-1 text-xs text-muted-foreground">{lp.into} / {lp.needed} XP → {t("level")} {levelFromXp(g.xp) + 1}</p>
          </div>
        </Card>
        <Card>
          <p className="text-sm font-semibold text-muted-foreground">{t("currentJourney")}</p>
          <p className="mt-1 font-display text-2xl font-bold">{t("dayOf", { a: g.child.day, b: g.child.journeyDays })}</p>
          <Bar pct={(g.child.day / g.child.journeyDays) * 100} tone="primary" className="mt-3" />
          <p className="mt-2 text-xs text-muted-foreground">{t("journeyProgress")}</p>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { n: g.today.length, l: t("todaysMissions"), c: "text-primary-foreground" },
          { n: done.length, l: t("completed"), c: "text-success" },
          { n: pending.length, l: t("awaitingApproval"), c: "text-gold" },
        ].map((s) => (
          <Card key={s.l} className="p-4 text-center">
            <p className={`font-display text-3xl font-bold ${s.c}`}>{s.n}</p>
            <p className="mt-1 text-xs font-semibold text-muted-foreground">{s.l}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Link to="/parent/create" className="flex h-16 items-center justify-center gap-2 rounded-2xl bg-accent font-display text-lg font-bold text-accent-foreground shadow-accent"><Plus className="size-5" />{t("createMission")}</Link>
        <Link to="/parent/library" className="flex h-16 items-center justify-center gap-2 rounded-2xl bg-primary font-display text-lg font-bold shadow-glow"><BookOpen className="size-5" />{t("manageLibrary")}</Link>
      </div>

      <Card>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold">{t("awaitingApproval")}</h2>
          {pending.length > 0 && <Link to="/parent/review" className="inline-flex items-center gap-1 text-sm font-bold text-accent">{t("review")}<ChevronRight className="size-4" /></Link>}
        </div>
        {pending.length === 0 ? <p className="mt-3 text-muted-foreground">{t("noneWaiting")}</p> : (
          <ul className="mt-3 space-y-2">
            {pending.map((a) => { const m = g.missionById(a.missionId); return m && (
              <li key={a.id} className="flex items-center gap-3 rounded-2xl bg-muted/60 p-3">
                <Hourglass className="size-5 shrink-0 text-gold" />
                <span className="min-w-0 flex-1 truncate font-semibold">{loc(m.title)}</span>
                <XpPill xp={m.xp} />
              </li>
            ); })}
          </ul>
        )}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-display text-xl font-semibold">{t("todaysMissions")}</h2>
          <ul className="mt-3 space-y-2">
            {g.today.map((a) => { const m = g.missionById(a.missionId); return m && (
              <li key={a.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl bg-muted/60 p-3">
                <span className="truncate font-semibold">{loc(m.title)}</span>
                <span className="flex items-center gap-2"><DifficultyTag d={m.difficulty} /><span className="text-xs font-bold text-muted-foreground">{statusLabel(a.status, t)}</span></span>
              </li>
            ); })}
          </ul>
        </Card>
        <Card className="flex items-center gap-4">
          <img src={bicycle} alt="" width={1024} height={1024} loading="lazy" className="w-28 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-muted-foreground">{t("rewardProgress")}</p>
            <p className="truncate font-display text-xl font-bold">{loc(g.reward.name)}</p>
            <Bar pct={rewardProgress(g.xp, g.reward.goal)} className="mt-2" />
            <p className="mt-1 text-sm font-bold text-gold">{g.xp.toLocaleString()} / {g.reward.goal.toLocaleString()} XP</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function statusLabel(s: string, t: ReturnType<typeof useI18n>["t"]) {
  if (s === "approved") return t("done");
  if (s === "pending") return t("pending");
  if (s === "retry") return t("tryAgain");
  return t("assigned");
}
