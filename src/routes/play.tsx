import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { Gift, Home, Map, Rocket, User } from "lucide-react";
import { Stars } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/play")({
  component: PlayLayout,
});

function PlayLayout() {
  const { t } = useI18n();
  const items = [
    { to: "/play", icon: Home, label: t("home") },
    { to: "/play/missions", icon: Rocket, label: t("missions") },
    { to: "/play/journey", icon: Map, label: t("journey") },
    { to: "/play/rewards", icon: Gift, label: t("rewards") },
    { to: "/play/profile", icon: User, label: t("profile") },
  ] as const;
  return (
    <div className="space-bg relative min-h-screen">
      <Stars />
      <main className="relative mx-auto max-w-lg px-4 pb-32 pt-5 md:max-w-3xl">
        <Outlet />
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="glass mx-auto grid max-w-lg grid-cols-5 rounded-3xl p-1.5 shadow-card">
          {items.map((it) => (
            <Link key={it.to} to={it.to} activeOptions={{ exact: true }}
              className="flex flex-col items-center gap-0.5 rounded-2xl py-2 text-[11px] font-bold text-muted-foreground transition-colors data-[status=active]:bg-primary data-[status=active]:text-primary-foreground data-[status=active]:shadow-glow">
              <it.icon className="size-6" />
              <span className="truncate">{it.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
