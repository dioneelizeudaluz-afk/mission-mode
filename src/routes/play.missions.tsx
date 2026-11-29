import { createFileRoute } from "@tanstack/react-router";
import { MissionTile } from "@/components/game/MissionTile";
import { Astronaut } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/play/missions")({
  head: () => pageHead("Missions", "Today's missions."),
  component: Missions,
});

function Missions() {
  const { t } = useI18n();
  const g = useGame();
  const done = g.today.filter((a) => a.status === "approved").length;
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">{t("todaysMissions")}</h1>
      <p className="font-semibold text-success">{done} / {g.today.length} {t("completed")}</p>
      {g.today.length === 0 && <div className="text-center"><Astronaut variant={g.child.avatar} className="mx-auto w-40" /><p>{t("noMissions")}</p></div>}
      <div className="space-y-3">{g.today.map((a, i) => { const m = g.missionById(a.missionId); return m && <MissionTile key={a.id} a={a} m={m} index={i} />; })}</div>
    </div>
  );
}
