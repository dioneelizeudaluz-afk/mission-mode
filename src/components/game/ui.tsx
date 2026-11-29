import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Globe, Zap } from "lucide-react";
import astronaut from "@/assets/astronaut.png";
import { LANGS, useI18n, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Avatar variants: same astronaut, different suit colours.
export const AVATAR_FILTERS = ["none", "hue-rotate(150deg)", "hue-rotate(260deg)", "hue-rotate(60deg) saturate(1.3)"];

export function Astronaut({ variant = 0, className, priority }: { variant?: number; className?: string; priority?: boolean }) {
  return (
    <img
      src={astronaut}
      alt=""
      width={1024}
      height={1024}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={cn("select-none object-contain drop-shadow-[0_20px_40px_rgba(112,71,255,0.45)]", className)}
      style={{ filter: AVATAR_FILTERS[variant] ?? "none" }}
    />
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex items-center gap-2 font-display font-bold tracking-wide", className)}>
      <span className="grid size-9 place-items-center rounded-xl bg-primary shadow-glow">
        <Zap className="size-5 text-gold" fill="currentColor" />
      </span>
      <span>MISSION<span className="text-accent"> MODE</span></span>
    </Link>
  );
}

export function Bar({ pct, tone = "gold", className }: { pct: number; tone?: "gold" | "success" | "primary" | "accent"; className?: string }) {
  const bg = { gold: "bg-gold", success: "bg-success", primary: "bg-primary", accent: "bg-accent" }[tone];
  return (
    <div className={cn("h-3 w-full overflow-hidden rounded-full bg-muted", className)}>
      <div className={cn("h-full rounded-full transition-all duration-700", bg)} style={{ width: `${Math.max(2, Math.min(100, pct))}%` }} />
    </div>
  );
}

export function XpPill({ xp, className }: { xp: number | string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-sm font-bold text-gold", className)}>
      <Zap className="size-3.5" fill="currentColor" />
      {xp} XP
    </span>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("glass rounded-3xl p-5 shadow-card", className)}>{children}</div>;
}

export function LangSelect({ className }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <label className={cn("relative inline-flex items-center", className)}>
      <span className="sr-only">{t("language")}</span>
      <Globe className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="h-10 appearance-none rounded-full border border-border bg-card pl-9 pr-4 text-sm font-semibold text-foreground outline-hidden focus:ring-2 focus:ring-ring"
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
    </label>
  );
}

export function DifficultyTag({ d }: { d: "easy" | "medium" | "hard" }) {
  const { t } = useI18n();
  const cls = { easy: "bg-success/15 text-success", medium: "bg-accent/15 text-accent", hard: "bg-primary/25 text-primary-foreground" }[d];
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide", cls)}>{t(d)}</span>;
}

export function Stars() {
  const dots = [[8, 12], [22, 70], [35, 30], [50, 85], [64, 18], [78, 55], [90, 32], [15, 45], [70, 90], [42, 8]];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map(([x, y], i) => (
        <span key={i} className="absolute size-1 rounded-full bg-foreground animate-twinkle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.3}s` }} />
      ))}
    </div>
  );
}
