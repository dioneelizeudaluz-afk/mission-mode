import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Shield } from "lucide-react";
import bicycle from "@/assets/bicycle.png";
import planet from "@/assets/planet.png";
import { Astronaut, Bar, Card, XpPill } from "@/components/game/ui";
import { Achievements } from "@/components/game/Achievements";
import { MissionTile } from "@/components/game/MissionTile";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { levelFromXp, levelProgress, rewardProgress } from "@/lib/game-logic";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/play/")({
  head: () => pageHead("Explorer base", "Your missions, XP and rewards."),
  component: ChildHome,
});

function ChildHome() {
  const { t, loc } = useI18n();
  const g = useGame();
  const lvl = levelFromXp(g.xp);
  const lp = levelProgress(g.xp);
  const active = g.today.find((a) => a.status === "active" || a.status === "retry") ?? g.today.find((a) => a.status === "todo");
  const activeM = active && g.missionById(active.missionId);
  const rest = g.today.filter((a) => a !== active);
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <Link to="/parent" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-muted px-3 text-xs font-bold text-muted-foreground"><Shield className="size-4" />{t("parent")}</Link>
        <XpPill xp={g.xp} className="text-base" />
      </div>

      <section className="relative overflow-hidden rounded-[2rem] bg-card p-5 shadow-card">
        <img src={planet} alt="" width={1024} height={1024} className="absolute -right-10 -top-10 w-44 opacity-80" />
        <div className="relative flex items-end gap-3">
          <Astronaut variant={g.child.avatar} priority className="w-36 shrink-0 animate-float sm:w-44" />
          <div className="min-w-0 pb-2">
            <p className="font-display text-3xl font-bold leading-tight">{t("hiExplorer", { name: g.child.name })}</p>
            <p className="text-muted-foreground">{t("readyForMission")}</p>
          </div>
        </div>
        <div className="relative mt-4 flex items-center gap-3">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary font-display shadow-glow">
            <span className="text-center leading-none"><span className="block text-[10px] uppercase">{t("level")}</span><span className="text-2xl font-bold">{lvl}</span></span>
          </span>
          <div className="min-w-0 flex-1">
            <Bar pct={lp.pct} className="h-4" />
            <p className="mt-1 text-sm font-bold text-gold">{lp.into} / {lp.needed} XP</p>
          </div>
        </div>
      </section>

      {activeM && active && (
        <div>
          <h2 className="mb-2 font-display text-lg font-semibold text-accent">{t("activeMission")}</h2>
          <Link to="/mission/$assignmentId" params={{ assignmentId: active.id }} className="block rounded-[2rem] bg-accent p-5 text-accent-foreground shadow-accent transition-transform active:scale-[0.98]">
            <p className="font-display text-3xl font-bold">{loc(activeM.title)}</p>
            <p className="mt-1 font-semibold opacity-80">{loc(activeM.desc)} · {activeM.minutes + active.extraMinutes} {t("minutes")} · +{activeM.xp} XP</p>
            {active.status === "retry" && <p className="mt-2 font-semibold">{t("retryMsg")}</p>}
            <span className="mt-4 inline-flex h-12 items-center gap-2 rounded-2xl bg-background px-6 font-display text-lg font-bold text-foreground">
              {active.status === "todo" ? t("start") : t("continue")}<ChevronRight className="size-5" />
            </span>
          </Link>
        </div>
      )}

      <div>
        <h2 className="mb-2 font-display text-lg font-semibold">{t("todaysMissions")}</h2>
        {g.today.length === 0 && <p className="text-muted-foreground">{t("noMissions")}</p>}
        <div className="space-y-3">{rest.map((a, i) => { const m = g.missionById(a.missionId); return m && <MissionTile key={a.id} a={a} m={m} index={i + 1} />; })}</div>
      </div>

      <Link to="/play/rewards" className="block">
        <Card className="flex items-center gap-4 border-gold/40">
          <img src={bicycle} alt="" width={1024} height={1024} loading="lazy" className="w-24 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">{t("specialReward")}</p>
            <p className="truncate font-display text-xl font-bold">{loc(g.reward.name)}</p>
            <Bar pct={rewardProgress(g.xp, g.reward.goal)} className="mt-2" />
            <p className="mt-1 text-sm font-bold text-gold">{g.xp.toLocaleString()} / {g.reward.goal.toLocaleString()} XP</p>
          </div>
        </Card>
      </Link>

      <div>
        <h2 className="mb-2 font-display text-lg font-semibold">{t("achievements")}</h2>
        <Achievements />
      </div>
    </div>
  );
}

