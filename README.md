# FinanceAgent

A mobile-first PWA financial tracker built on top of the Finance API. Displays bank accounts, transactions, budgeting breakdowns by tag, and supports tagging transactions.

---

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4 + shadcn/ui** (new-york style, neutral base)
- **@ducanh2912/next-pwa** — service worker, installable PWA
- **next-themes** — dark/light/system theme
- **lucide-react** — icons

---

## Architecture

### Two-tier API model

The browser never calls the Finance API directly. Every request is proxied through Next.js Route Handlers:

```
Browser → /api/* (Next.js, same origin) → https://bankdb.up.railway.app (Finance API)
```

The `API_KEY` lives in `.env.local` as a server-only variable (no `NEXT_PUBLIC_` prefix) and is never bundled into client JavaScript.

### Finance API contract (from SetupGuide)

- Finance owns all bank data ingestion — the app only **reads** accounts, balances, and transactions
- Auth: every request to the Finance API includes `X-Api-Key: <key>`
- No tenant ID is ever sent — the key resolves the tenant automatically
- Writable from this app: account custom names, transaction tags
- Not writable: bank connections, bank accounts, balances, raw transaction records

---

## Features (current)

| Page | Description |
|---|---|
| `/dashboard` | Total balance across all accounts + 8 most recent transactions |
| `/accounts` | All bank accounts with balances; rename any account with a custom name |
| `/transactions` | Full transaction list, filterable by account and date range; assign/create tags per transaction |
| `/budgeting` | Current month's spending grouped by tag with progress bars |
| `/settings` | API connection test, dark/light/system theme toggle |

**PWA:** installable, manifest + service worker configured. PWA is disabled in dev to avoid stale cache issues — test PWA behaviour via `npm run build && npm run start`.

---

## Getting started (dev)

1. Clone the repo
2. Create `.env.local` in the project root:

```
NEXT_PUBLIC_API_BASE_URL=https://bankdb.up.railway.app
API_KEY=<your-api-key>
```

3. Install and run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build (webpack, required for next-pwa) |
| `npm run start` | Serve the production build locally |

---

## Deployment (Railway)

1. Push to `main` — Railway auto-detects Next.js and runs `npm run build` then `npm start`
2. Set these environment variables in the Railway dashboard under **Variables**:
   - `NEXT_PUBLIC_API_BASE_URL` — Finance API base URL
   - `API_KEY` — your secret API key

No `output: 'export'` is set — Railway runs the Node.js server, not static HTML.

---

## Project structure

```
app/
  api/                        # Server-side proxy routes (API_KEY lives here)
    accounts/route.ts
    accounts/[id]/route.ts
    transactions/route.ts
    transactions/[id]/tags/route.ts
    tags/route.ts
  (app)/                      # Route group: pages with bottom nav
    dashboard/page.tsx
    accounts/page.tsx
    transactions/page.tsx
    budgeting/page.tsx
    layout.tsx
  settings/page.tsx
  layout.tsx                  # Root layout: ThemeProvider, fonts, Toaster
  page.tsx                    # Redirects → /dashboard

components/
  layout/                     # BottomNav, PageHeader
  dashboard/                  # TotalBalanceCard, RecentTransactionsList
  accounts/                   # AccountCard, EditAccountNameDialog
  transactions/               # TransactionItem, TransactionFilters, TagBadge, TagAssignSheet
  budgeting/                  # BudgetCategoryBar
  providers/                  # ThemeProvider

lib/
  types.ts                    # BankAccount, Transaction, Tag (matches live API shapes)
  api.ts                      # Typed fetch wrappers → /api/* proxy routes
  utils.ts                    # cn(), formatCurrency(), formatDate(), fromMinorUnits(), getMonthBounds()
  hooks/
    useAccounts.ts
    useTransactions.ts
    useTags.ts

public/
  manifest.json
  icons/                      # 192x192, 512x512, apple-touch-icon
```

---

## Future plans

- **Merchant tag rules** — auto-tag transactions by merchant name (API supports `POST /api/v1/merchant-tag-rules`)
- **Subscriptions** — detect and display recurring charges (API supports subscriptions endpoint)
- **Multiple accounts view** — per-account transaction drill-down
- **Budget targets** — set a spending limit per tag and track against it
- **Polish / TrainingAI alignment** — apply `h-dvh`, `active:scale-95`, brand accent colour, improved safe area insets matching the TrainingAI PWA style
- **PWA icons** — replace placeholder teal squares with proper branded icons
- **Notifications** — push notification when a new transaction is posted (requires subscription model)
