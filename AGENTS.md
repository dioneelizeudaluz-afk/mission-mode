<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All UI text goes through `useI18n()` (src/lib/i18n.tsx); every key exists in en, pt, es, fr. Why: language switching must cover the whole app.
- Mission/reward names are `Localized` objects; render with `loc()`. Why: sample content is translated, custom content falls back.
- Game state is in-memory React context (src/lib/game-store.tsx); only the language persists (localStorage). Why: prototype, ready to swap for Lovable Cloud tables.
- Game rules (levels, XP approval, milestones) live in src/lib/game-logic.ts with tests in src/test/game-logic.test.ts. Why: keep rules pure and testable.
- Mission suggestions are a labeled frontend demo (src/lib/mission-suggest.ts); replace with an AI Gateway server function later. Why: no AI connected yet.
- Single dark theme; colors only via tokens in src/styles.css (primary purple, accent orange, gold XP, success mint).
