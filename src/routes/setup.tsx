import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ShieldCheck } from "lucide-react";
import chest from "@/assets/chest.png";
import { AVATAR_FILTERS, Astronaut, Bar, Card, LangSelect, Logo } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/setup")({
  head: () => pageHead("Parent setup", "Create your explorer's profile, journey and grand reward."),
  component: Setup,
});

const inputCls = "h-14 w-full rounded-2xl border border-input bg-background/60 px-4 text-lg outline-hidden focus:ring-2 focus:ring-ring";

function Setup() {
  const { t, lang, loc } = useI18n();
  const g = useGame();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(g.child.name);
  const [age, setAge] = useState(g.child.age);
  const [avatar, setAvatar] = useState(g.child.avatar);
  const [days, setDays] = useState(g.child.journeyDays);
  const [goal, setGoal] = useState(g.child.dailyGoal);
  const [reward, setReward] = useState(loc(g.reward.name));
  const [xpGoal, setXpGoal] = useState(g.reward.goal);
  const total = 4;

  const launch = () => {
    g.updateChild({ name: name.trim() || "Explorer", age, avatar, journeyDays: days, dailyGoal: goal });
    g.updateReward({ name: { [lang]: reward.trim() || loc(g.reward.name) }, goal: Math.max(100, xpGoal) });
    navigate({ to: "/parent" });
  };

  return (
    <div className="space-bg min-h-screen px-5 py-5">
      <header className="mx-auto flex max-w-xl items-center justify-between">
        <Logo />
        <LangSelect />
      </header>
      <main className="mx-auto mt-6 max-w-xl">
        <p className="text-sm font-semibold text-muted-foreground">{t("stepOf", { a: step + 1, b: total })}</p>
        <Bar pct={((step + 1) / total) * 100} tone="primary" className="mt-2 h-2" />
        <Card className="mt-6 animate-pop" key={step}>
          {step === 0 && (
            <div className="text-center">
              <Astronaut variant={avatar} priority className="mx-auto w-48" />
              <h1 className="mt-2 font-display text-3xl font-bold">{t("setupWelcome")}</h1>
              <p className="mt-3 text-muted-foreground">{t("setupIntro")}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-success/15 px-4 py-2 text-sm font-semibold text-success"><ShieldCheck className="size-4" />{t("parentAccessBody")}</p>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-5">
              <label className="block"><span className="mb-2 block font-semibold">{t("childName")}</span>
                <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} maxLength={20} />
              </label>
              <div>
                <span className="mb-2 block font-semibold">{t("childAge")}</span>
                <div className="grid grid-cols-7 gap-2">
                  {[4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <button key={n} type="button" onClick={() => setAge(n)} className={cn("h-12 rounded-xl font-display text-lg font-bold", age === n ? "bg-primary shadow-glow" : "bg-muted")}>{n}</button>
                  ))}
                </div>
              </div>
              <div>
                <span className="mb-2 block font-semibold">{t("chooseAvatar")}</span>
                <div className="grid grid-cols-4 gap-3">
                  {AVATAR_FILTERS.map((_, i) => (
                    <button key={i} type="button" aria-label={`${t("chooseAvatar")} ${i + 1}`} aria-pressed={avatar === i} onClick={() => setAvatar(i)}
                      className={cn("relative rounded-2xl bg-muted p-1 transition", avatar === i && "ring-3 ring-accent")}>
                      <Astronaut variant={i} className="aspect-square w-full" />
                      {avatar === i && <Check className="absolute right-1 top-1 size-5 rounded-full bg-accent p-0.5 text-accent-foreground" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <span className="mb-2 block font-semibold">{t("journeyDuration")}</span>
                <div className="grid grid-cols-3 gap-2">
                  {[14, 30, 60].map((n) => (
                    <button key={n} type="button" onClick={() => setDays(n)} className={cn("h-16 rounded-2xl font-display text-xl font-bold", days === n ? "bg-primary shadow-glow" : "bg-muted")}>{n} <span className="text-sm font-medium">{t("days")}</span></button>
                  ))}
                </div>
              </div>
              <div>
                <span className="mb-2 block font-semibold">{t("dailyGoal")}</span>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" onClick={() => setGoal(n)} className={cn("h-14 rounded-2xl font-display text-xl font-bold", goal === n ? "bg-accent text-accent-foreground" : "bg-muted")}>{n}</button>
                  ))}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{goal} {t("missionsPerDay")}</p>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-5">
              <img src={chest} alt="" width={1024} height={1024} className="mx-auto w-36" />
              <label className="block"><span className="mb-2 block font-semibold">{t("rewardName")}</span>
                <input className={inputCls} value={reward} onChange={(e) => setReward(e.target.value)} maxLength={40} />
              </label>
              <label className="block"><span className="mb-2 block font-semibold">{t("xpGoal")}</span>
                <input type="number" min={100} step={100} className={inputCls} value={xpGoal} onChange={(e) => setXpGoal(Number(e.target.value))} />
              </label>
            </div>
          )}
        </Card>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button type="button" disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="h-14 rounded-2xl bg-muted font-display text-lg font-semibold disabled:opacity-40">{t("back")}</button>
          {step < total - 1 ? (
            <button type="button" onClick={() => setStep((s) => s + 1)} className="h-14 rounded-2xl bg-primary font-display text-lg font-bold shadow-glow">{t("next")}</button>
          ) : (
            <button type="button" onClick={launch} className="h-14 rounded-2xl bg-accent font-display text-lg font-bold text-accent-foreground shadow-accent">{t("launch")}</button>
          )}
        </div>
      </main>
    </div>
  );
}
