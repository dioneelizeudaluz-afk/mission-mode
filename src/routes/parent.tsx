import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { Gamepad2 } from "lucide-react";
import { LangSelect, Logo } from "@/components/game/ui";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/parent")({
  component: ParentLayout,
});

function ParentLayout() {
  const { t } = useI18n();
  return (
    <div className="space-bg min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3">
          <Logo className="text-base" />
          <div className="flex items-center gap-2">
            <LangSelect className="hidden sm:inline-flex" />
            <Link to="/play" className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-bold text-accent-foreground">
              <Gamepad2 className="size-4" />{t("switchToChild")}
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 pb-16">
        <Outlet />
        <p className="mt-10 text-center text-xs text-muted-foreground">{t("demoState")}</p>
      </main>
    </div>
  );
}
