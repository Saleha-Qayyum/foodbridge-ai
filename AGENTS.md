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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## FoodBridge AI architecture

- **Stack.** TanStack Start + TypeScript + TanStack Router + Tailwind v4. No react-router-dom, no src/pages: route-level screens are the files in `src/routes/` (the "pages" layer). Why: the platform's web stack is fixed.
- **Backend is external.** The backend is a separate FastAPI app (SQLite, SQLAlchemy, Gemini extraction, deterministic NGO matching). Never add Lovable Cloud, Supabase, Firebase, server functions or any other backend/data store to stand in for it. Why: frontend and backend must stay independent.
- **API access.** All HTTP goes through `apiClient` in `src/services/api.ts`, whose base URL comes only from `VITE_API_BASE_URL` (`.env.example` holds placeholders only). Add one function per endpoint in `src/services/<domain>.ts`, and only for endpoints the backend contract actually defines; never invent endpoints.
- **Demo data.** Fictional records live only in `src/data/`, carry `isDemo: true`, and every screen rendering them shows `DemoBadge`. Never present a mock operation as a real backend or Gemini result.
- **Folders.** `components/ui` (shadcn primitives), `components/common` (app building blocks), `components/navigation`, `components/dashboard`, `layouts/` (PublicLayout, DashboardLayout), `context/` (React Context providers), `hooks/`, `services/`, `utils/`, `data/`, `assets/`, `config/`.
- **Roles and navigation.** `src/config/roles.ts` is the single source of truth for the four roles and their nav. Each role has a layout route `src/routes/<role>.tsx` rendering `DashboardLayout`; each nav item needs a matching `src/routes/<role>.<section>.tsx`.
- **Roles are not auth.** The role comes from the URL and the role switcher is demo navigation; never describe it as authorisation.
- **Styling.** Colours, fonts and shadows are semantic tokens in `src/styles.css` (light and `.dark`); components use tokens, never hard-coded colours. Theme state lives in `ThemeContext`.
