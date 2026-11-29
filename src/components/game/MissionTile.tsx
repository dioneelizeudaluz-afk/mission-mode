import { Check, Clock, Hourglass, Play, RotateCcw } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import type { Assignment, Mission } from "@/lib/game-store";
import { XpPill } from "./ui";
import { cn } from "@/lib/utils";

const ICON_BG = ["bg-accent", "bg-primary", "bg-success", "bg-gold"];

export function MissionTile({ a, m, index }: { a: Assignment; m: Mission; index: number }) {
  const { t, loc } = useI18n();
  const playable = a.status === "todo" || a.status === "active" || a.status === "retry";
  const body = (
    <div className={cn("glass flex items-center gap-4 rounded-3xl p-4 shadow-card transition-transform", playable && "active:scale-[0.98] hover:-translate-y-0.5")}>
      <div className={cn("grid size-14 shrink-0 place-items-center rounded-2xl font-display text-2xl font-bold text-background", ICON_BG[index % 4])}>
        {loc(m.title).charAt(0)}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-lg font-semibold">{loc(m.title)}</p>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1"><Clock className="size-3.5" />{m.minutes + a.extraMinutes} {t("minutes")}</span>
          <XpPill xp={m.xp} className="py-0.5 text-xs" />
        </div>
        {a.status === "retry" && <p className="mt-1 text-sm font-semibold text-accent">{t("retryMsg")}</p>}
      </div>
      <StatusBadge status={a.status} />
    </div>
  );
  if (!playable) return body;
  return <Link to="/mission/$assignmentId" params={{ assignmentId: a.id }}>{body}</Link>;
}

function StatusBadge({ status }: { status: Assignment["status"] }) {
  const { t } = useI18n();
  if (status === "approved") return <span className="grid size-11 shrink-0 place-items-center rounded-full bg-success text-success-foreground"><Check className="size-6" /></span>;
  if (status === "pending") return <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold/15 px-3 py-1.5 text-xs font-bold text-gold"><Hourglass className="size-3.5" />{t("waiting")}</span>;
  if (status === "retry") return <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"><RotateCcw className="size-5" /></span>;
  return <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow"><Play className="size-5" fill="currentColor" /></span>;
}
