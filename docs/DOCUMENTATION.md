# Aetheris Admin Template — Buyer Documentation

## 1. Architecture Overview
```
src/
├── app/
│   ├── (auth)/          # Split-screen login, register, 2FA
│   ├── (dashboard)/     # 4 Niche Workspaces + Settings + UI Kit
│   ├── globals.css      # Design tokens (Dark/Light + Bento hairline)
│   └── layout.tsx       # Root fonts & ThemeProvider
├── components/
│   ├── bento/           # BentoGrid, BentoCard, KpiCard, ChartCard, DataTable
│   ├── layout/          # AppSidebar, TopHeader, CommandMenu, ThemeCustomizer
│   ├── providers/       # Theme & Customizer Context
│   └── ui/              # Radix-based atomic UI primitives
├── config/              # Site branding, navigation, theme presets
├── data/                # Typed mock datasets (swap with your API/DB)
├── i18n/                # EN/ID dictionary
└── lib/                 # Currency, compact numbers, CSV export helpers
```

## 2. Rebranding in 60 Seconds
Edit `src/config/site.ts` to update the template name, workspace label, user profile, and metadata.

## 3. Swapping Mock Data with Real APIs
All dashboard data lives in `src/data/*.ts` with strict TypeScript interfaces (`LlmLogRecord`, `TransactionRecord`, `OrderRecord`, `DealCard`). Replace these imports with your Prisma, Supabase, tRPC, or REST queries.

## 4. Deployment (Vercel / Docker)
Run `npm run build` to verify static/SSR compilation, then deploy directly to Vercel or any Node 22+ container.
