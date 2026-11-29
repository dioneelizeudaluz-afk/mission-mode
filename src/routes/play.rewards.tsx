import { createFileRoute } from "@tanstack/react-router";
import bicycle from "@/assets/bicycle.png";
import chest from "@/assets/chest.png";
import { Bar, Card } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { rewardProgress } from "@/lib/game-logic";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/play/rewards")({
  head: () => pageHead("Rewards", "Your treasure and real-life rewards."),
  component: Rewards,
});

function Rewards() {
  const { t, loc } = useI18n();
  const g = useGame();
  const pct = rewardProgress(g.xp, g.reward.goal);
  const unlocked = pct >= 100;
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold">{t("rewards")}</h1>
      <Card className="relative overflow-hidden border-gold/40 text-center">
        <div className="absolute inset-x-0 top-0 h-40 bg-gold/10 blur-3xl" />
        <img src={unlocked ? chest : bicycle} alt="" width={1024} height={1024} fetchPriority="high" className="relative mx-auto w-60 animate-float" />
        <p className="relative text-xs font-bold uppercase tracking-widest text-gold">{t("specialReward")}</p>
        <h2 className="relative mt-1 font-display text-3xl font-bold">{loc(g.reward.name)}</h2>
        {unlocked ? (
          <p className="relative mt-3 animate-pop font-display text-2xl font-bold text-success">{t("unlocked")} {t("unlockMsg")}</p>
        ) : (
          <>
            <Bar pct={pct} className="relative mt-4 h-5" />
            <p className="relative mt-2 font-display text-2xl font-bold text-gold">{g.xp.toLocaleString()} / {g.reward.goal.toLocaleString()} XP</p>
            <p className="relative text-sm text-muted-foreground">{t("xpToGo", { n: (g.reward.goal - g.xp).toLocaleString() })}</p>
          </>
        )}
      </Card>
      <Card className="flex items-center justify-between">
        <span className="font-semibold text-muted-foreground">{t("journeyDuration")}</span>
        <span className="font-display text-xl font-bold">{g.child.journeyDays} {t("days")}</span>
      </Card>
    </div>
  );
}
