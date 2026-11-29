import { createFileRoute, Link } from "@tanstack/react-router";
import { Globe2, Map, Sparkles, Trophy, Zap } from "lucide-react";
import spaceBg from "@/assets/space-bg.jpg";
import planet from "@/assets/planet.png";
import chest from "@/assets/chest.png";
import bicycle from "@/assets/bicycle.png";
import { Astronaut, Card, LangSelect, Logo, Stars } from "@/components/game/ui";
import { LANGS, useI18n } from "@/lib/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("Turn daily battles into missions", "Parents turn everyday tasks into space missions. Kids earn XP and unlock real rewards."),
  component: Landing,
});

function Landing() {
  const { t } = useI18n();
  const steps = [
    { icon: Sparkles, title: t("step1Title"), body: t("step1Body"), tone: "bg-primary" },
    { icon: Zap, title: t("step2Title"), body: t("step2Body"), tone: "bg-gold text-gold-foreground" },
    { icon: Map, title: t("step3Title"), body: t("step3Body"), tone: "bg-accent text-accent-foreground" },
    { icon: Trophy, title: t("step4Title"), body: t("step4Body"), tone: "bg-success text-success-foreground" },
  ];
  return (
    <div className="min-h-screen bg-background">
      <section className="relative overflow-hidden">
        <img src={spaceBg} alt="" width={1024} height={1536} fetchPriority="high" className="absolute inset-0 size-full object-cover opacity-90" />
        <Stars />
        <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5">
          <Logo className="text-lg" />
          <LangSelect />
        </header>
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-6 px-5 pb-16 pt-4 md:grid-cols-2 md:pb-28">
          <div className="text-center md:text-left">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-accent">MISSION MODE</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">{t("tagline")}</h1>
            <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground md:mx-0">{t("heroSub")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link to="/setup" className="inline-flex h-14 items-center justify-center rounded-2xl bg-accent px-7 font-display text-lg font-bold text-accent-foreground shadow-accent transition-transform hover:-translate-y-0.5">
                {t("ctaStart")}
              </Link>
              <Link to="/play" className="inline-flex h-14 items-center justify-center rounded-2xl border border-border bg-card/60 px-7 font-display text-lg font-semibold backdrop-blur-md transition-colors hover:bg-card">
                {t("ctaExplore")}
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <img src={planet} alt="" width={1024} height={1024} className="absolute -right-6 -top-4 w-32 animate-float md:w-40" style={{ animationDelay: "1s" }} />
            <Astronaut priority className="relative w-full animate-float" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center font-display text-4xl font-bold">{t("howItWorks")}</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Card key={s.title} className="relative">
              <span className="absolute right-5 top-4 font-display text-4xl font-bold text-muted">{i + 1}</span>
              <span className={`grid size-12 place-items-center rounded-2xl ${s.tone}`}><s.icon className="size-6" /></span>
              <h3 className="mt-4 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-10 md:grid-cols-2">
        <Card className="relative overflow-hidden p-8">
          <div className="flex items-end justify-center gap-2">
            <img src={chest} alt="" width={1024} height={1024} loading="lazy" className="w-40" />
            <img src={bicycle} alt="" width={1024} height={1024} loading="lazy" className="w-48" />
          </div>
        </Card>
        <div>
          <h2 className="font-display text-4xl font-bold">{t("step4Title")}</h2>
          <p className="mt-3 text-lg text-muted-foreground">{t("step4Body")}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Card className="flex flex-col items-center gap-5 p-8 text-center">
          <Globe2 className="size-10 text-primary" />
          <h2 className="font-display text-3xl font-bold">{t("langTitle")}</h2>
          <p className="text-muted-foreground">{t("langBody")}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {LANGS.map((l) => <span key={l.code} className="rounded-full bg-muted px-4 py-2 font-semibold">{l.label}</span>)}
          </div>
        </Card>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-10 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <Logo />
            <p className="mt-2 text-sm text-muted-foreground">{t("footer")}</p>
          </div>
          <nav className="flex gap-5 text-sm font-semibold text-muted-foreground">
            <Link to="/setup" className="hover:text-foreground">{t("parent")}</Link>
            <Link to="/parent" className="hover:text-foreground">{t("switchToParent")}</Link>
            <Link to="/play" className="hover:text-foreground">{t("switchToChild")}</Link>
          </nav>
          <p className="text-xs text-muted-foreground">© 2026 MISSION MODE</p>
        </div>
      </footer>
    </div>
  );
}
