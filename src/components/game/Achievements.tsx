import { Award } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { levelFromXp } from "@/lib/game-logic";

export function Achievements() {
  const { t } = useI18n();
  const g = useGame();
  const list = [
    { l: t("ach1"), on: g.lifetimeCompleted >= 1, c: "bg-success text-success-foreground" },
    { l: t("ach2"), on: levelFromXp(g.xp) >= 3, c: "bg-primary" },
    { l: t("ach3"), on: g.lifetimeCompleted >= 15, c: "bg-accent text-accent-foreground" },
    { l: t("ach4"), on: g.child.day >= 7 && g.lifetimeCompleted >= 21, c: "bg-gold text-gold-foreground" },
  ];
  return (
    <div className="grid grid-cols-4 gap-2">
      {list.map((a) => (
        <div key={a.l} className={`flex flex-col items-center gap-1 rounded-2xl p-2 text-center ${a.on ? "" : "opacity-35"}`}>
          <span className={`grid size-14 place-items-center rounded-full ${a.on ? a.c : "bg-muted"}`}><Award className="size-7" /></span>
          <span className="text-[11px] font-bold leading-tight">{a.l}</span>
        </div>
      ))}
    </div>
  );
}
