# FoodBridge AI — frontend

Frontend for FoodBridge AI, an AI-assisted surplus-food coordination platform connecting restaurants with NGOs. The backend is a separate FastAPI application; this project never replaces it.

LIVE AT: https://foodbridge-ai-weld.vercel.app/

## Stack

React 19, TypeScript, Vite, TanStack Start + TanStack Router, Tailwind CSS v4, Axios, React Context, Lucide icons.

## Setup

```
bun install
cp .env.example .env.local   # then set VITE_API_BASE_URL to your FastAPI backend
bun run dev
```

Without `VITE_API_BASE_URL` the app runs on fictional demo data, labelled as such.

## Structure (src/)

| Folder | Purpose |
| --- | --- |
| `routes/` | Route-level screens (the "pages" layer) and role layout routes |
| `layouts/` | `PublicLayout`, role-based `DashboardLayout` |
| `components/ui` | Base primitives (button, card, dialog, input…) |
| `components/common` | App building blocks: badges, stat card, form field, modal, loading/empty/error states |
| `components/navigation` | Site header/footer, role sidebar, mobile tab bar, demo role switcher |
| `components/dashboard` | Shared dashboard screens |
| `context/` | Theme and role context |
| `hooks/` | `useTheme`, `useRole`, `useDisclosure` |
| `services/` | Axios instance (`api.ts`); one file per backend domain as contracts are agreed |
| `utils/` | Formatters and helpers |
| `data/` | Fictional demo data only |
| `config/` | Roles and navigation |
| `assets/` | Images and static assets |

## Routes

`/`, and one area per role: `/restaurant`, `/ngo`, `/buyer` (P1), `/admin`.
