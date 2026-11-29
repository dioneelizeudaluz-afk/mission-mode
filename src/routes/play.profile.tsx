import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Music, Shield, Volume2 } from "lucide-react";
import { Achievements } from "@/components/game/Achievements";
import { Astronaut, Card, LangSelect, XpPill } from "@/components/game/ui";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import { useGame } from "@/lib/game-store";
import { levelFromXp } from "@/lib/game-logic";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/play/profile")({
  head: () => pageHead("Profile", "Your explorer profile and settings."),
  component: Profile,
});

function Profile() {
  const { t } = useI18n();
  const g = useGame();
  const [sound, setSound] = useState(true);
  const [music, setMusic] = useState(false);
  return (
    <div className="space-y-5">
      <Card className="text-center">
        <Astronaut variant={g.child.avatar} priority className="mx-auto w-40" />
        <h1 className="font-display text-3xl font-bold">{g.child.name}</h1>
        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold">{t("level")} {levelFromXp(g.xp)}</span>
          <XpPill xp={g.xp} />
        </div>
      </Card>
      <div><h2 className="mb-2 font-display text-lg font-semibold">{t("achievements")}</h2><Achievements /></div>
      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-3"><span className="font-semibold">{t("language")}</span><LangSelect /></div>
        <label className="flex items-center justify-between gap-3"><span className="inline-flex items-center gap-2 font-semibold"><Volume2 className="size-5" />{t("sound")}</span><Switch checked={sound} onCheckedChange={setSound} /></label>
        <label className="flex items-center justify-between gap-3"><span className="inline-flex items-center gap-2 font-semibold"><Music className="size-5" />{t("music")}</span><Switch checked={music} onCheckedChange={setMusic} /></label>
      </Card>
      <Link to="/parent" className="block">
        <Card className="flex items-center gap-3">
          <Shield className="size-8 shrink-0 text-success" />
          <div><p className="font-display text-lg font-bold">{t("parentAccess")}</p><p className="text-sm text-muted-foreground">{t("parentAccessBody")}</p></div>
        </Card>
      </Link>
    </div>
  );
}
