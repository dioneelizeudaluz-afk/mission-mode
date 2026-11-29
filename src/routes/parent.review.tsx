import { createFileRoute } from "@tanstack/react-router";
import { Check, Clock, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Astronaut, Card, XpPill } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/parent/review")({
  head: () => pageHead("Mission review", "Approve completed missions and award XP."),
  component: Review,
});

function Review() {
  const { t, loc } = useI18n();
  const g = useGame();
  const pending = g.today.filter((a) => a.status === "pending");
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold">{t("missionReview")}</h1>
      {pending.length === 0 && (
        <Card className="text-center"><Astronaut variant={g.child.avatar} className="mx-auto w-32" /><p className="mt-2 text-lg font-semibold">{t("noneWaiting")}</p></Card>
      )}
      {pending.map((a) => {
        const m = g.missionById(a.missionId);
        if (!m) return null;
        return (
          <Card key={a.id}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <p className="font-display text-2xl font-bold">{loc(m.title)}</p>
                <p className="text-muted-foreground">{loc(m.desc)} · {g.child.name}</p>
              </div>
              <XpPill xp={m.xp} />
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <button type="button" onClick={() => { g.approveMission(a.id); toast.success(t("approvedToast", { xp: m.xp })); }} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-success font-display text-lg font-bold text-success-foreground"><Check className="size-5" />{t("approve")}</button>
              <button type="button" onClick={() => { g.retryMission(a.id); toast(t("retryToast"), { description: t("retryMsg") }); }} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-muted font-display text-lg font-semibold"><RotateCcw className="size-5" />{t("retry")}</button>
              <button type="button" onClick={() => { g.addTime(a.id); toast(t("timeToast")); }} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-muted font-display text-lg font-semibold"><Clock className="size-5" />{t("addTime")}</button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
