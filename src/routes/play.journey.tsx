import { createFileRoute } from "@tanstack/react-router";
import { Lock, Check } from "lucide-react";
import planet from "@/assets/planet.png";
import chest from "@/assets/chest.png";
import { Astronaut, Card } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { JOURNEY_MILESTONES, journeyIndex } from "@/lib/game-logic";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/play/journey")({
  head: () => pageHead("Journey map", "Travel across planets as you earn XP."),
  component: Journey,
});

const HUES = ["hue-rotate(0deg)", "grayscale(0.6) brightness(1.3)", "hue-rotate(200deg)", "hue-rotate(120deg)", "hue-rotate(300deg)", "none"];

function Journey() {
  const { t, d } = useI18n();
  const g = useGame();
  const cur = journeyIndex(g.xp);
  const next = JOURNEY_MILESTONES[cur + 1];
  // Render from top (final planet) to bottom (launch pad), zig-zagging.
  const nodes = JOURNEY_MILESTONES.map((xp, i) => ({ xp, i })).reverse();
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold">{t("journey")}</h1>
      <div className="grid grid-cols-2 gap-3">
        <Card className="p-4"><p className="text-xs font-bold text-muted-foreground">{t("nextMilestone")}</p><p className="font-display text-xl font-bold text-gold">{next !== undefined ? `${next} XP` : "★"}</p></Card>
        <Card className="p-4"><p className="text-xs font-bold text-muted-foreground">{t("dayOf", { a: g.child.day, b: g.child.journeyDays })}</p><p className="font-display text-xl font-bold text-success">{g.lifetimeCompleted} <span className="text-sm text-muted-foreground">{t("missionsDone")}</span></p></Card>
      </div>
      <div className="relative py-4">
        <svg aria-hidden className="absolute inset-0 size-full" preserveAspectRatio="none" viewBox="0 0 100 600">
          <path d="M30 40 C 90 90, 90 110, 70 140 S 10 200, 30 240 S 90 300, 70 340 S 10 400, 30 440 S 90 500, 70 560" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" className="text-primary" />
        </svg>
        <div className="relative space-y-6">
          {nodes.map(({ xp, i }) => {
            const unlocked = i <= cur;
            const here = i === cur;
            const last = i === JOURNEY_MILESTONES.length - 1;
            return (
              <div key={i} className={cn("flex items-center gap-3", i % 2 === 0 ? "flex-row" : "flex-row-reverse text-right")}>
                <div className={cn("relative size-28 shrink-0", !unlocked && "opacity-40 grayscale")}>
                  <img src={last ? chest : planet} alt="" width={1024} height={1024} loading="lazy" className="size-full object-contain" style={{ filter: last ? undefined : HUES[i] }} />
                  {here && <Astronaut variant={g.child.avatar} className="absolute -top-8 left-1/2 w-16 -translate-x-1/2 animate-float" />}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-xl font-bold">{d.planets[i]}</p>
                  <p className="text-sm font-bold text-gold">{xp} XP</p>
                  <p className={cn("mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold", here ? "bg-accent text-accent-foreground" : unlocked ? "bg-success/20 text-success" : "bg-muted text-muted-foreground")}>
                    {here ? t("youAreHere") : unlocked ? <><Check className="size-3" />{t("done")}</> : <><Lock className="size-3" />{t("locked")}</>}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
