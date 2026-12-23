<div align="center">

# ✦ Aetheris — Minimalist Bento Admin Template

**Awwwards-inspired, commercial-grade Admin Dashboard Template** engineered for **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Radix / shadcn/ui**.

Designed for **ThemeForest**, **UI8**, **Gumroad / Lemon Squeezy**, and **Indie SaaS Boilerplates**.

[![Next.js](https://img.shields.io/badge/Next.js-16.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Commercial_Ready-10B981?style=flat-square)](#license)

<br />

<img src="./public/preview.png" alt="Aetheris AI & LLM Operations Dashboard Preview" width="100%" style="border-radius: 12px;" />

</div>

---

## ✨ Why Aetheris?

Most admin templates look like cramped 2018 spreadsheets. **Aetheris** treats enterprise data architecture like high-end editorial design—combining **Linear / Vercel dark-first minimalism**, **asymmetrical Bento Grids**, `1px` hairline borders, and **keyboard-first (`⌘K`) workflows**.

- **🎨 Awwwards Minimalist Bento Aesthetic** — Obsidian (`#09090B`) Dark Mode & Bone (`#FAFAFA`) Light Mode with subtle `1px` hairline borders and zero visual clutter.
- **⚡ 4 Complete Niche Workspaces** — Ready-to-sell demos for **AI & LLM Ops**, **Fintech & RevOps**, **E-Commerce**, and **CRM Kanban**.
- **⌨️ Global `Cmd+K` Command Palette** — Instant fuzzy navigation, theme switching, RTL toggle, and EN/ID language switching.
- **🎛️ Live Theme Customizer** — 5 curated accent presets, Bento border-radius (`none` / `sm` / `md` / `lg`), grid density (`compact` / `default` / `comfortable`), **RTL (`dir="rtl"`)**, and **i18n**.
- **🧩 Clean Modular Architecture** — Strictly typed `src/data/` layer so you can swap mock data for **Prisma**, **Supabase**, **tRPC**, or **REST** in minutes.

---

## 🚀 Included Workspaces & Pages

| Route | Workspace / Page | Key Capabilities |
| :--- | :--- | :--- |
| `/` | **AI & LLM Operations** | Token throughput chart, multi-model latency & share, inference logs + slide-over JSON trace inspector |
| `/fintech` | **Fintech & RevOps** | Treasury KPIs, cashflow velocity chart, corporate virtual cards, quick wire form, settlement ledger |
| `/ecommerce` | **E-Commerce & Fulfillment** | GMV & daily revenue bars, low-stock inventory alerts, order fulfillment table + CSV export |
| `/crm` | **CRM & Deal Pipeline** | Interactive **@dnd-kit** drag-and-drop Kanban board across 5 stages + Create Deal modal |
| `/ui-kit` | **UI Kit Showcase** | Live component & token catalog (Buttons, Badges, Inputs, Switches, Bento Skeletons) |
| `/settings` | **Settings & RBAC** | Profile, 2FA/Audit toggles, Team & RBAC roles, Billing plan, Scoped API Keys |
| `/login`, `/register`, `/two-factor` | **Authentication Suite** | Split-screen Awwwards editorial auth layouts with live metric preview |

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router + Turbopack)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 + CSS Custom Properties
- **Primitives**: Radix UI (`Dialog`, `Sheet`, `Tabs`, `Switch`, `DropdownMenu`, `Tooltip`, `Avatar`)
- **Data & Visualization**: TanStack Table v8 + Recharts + Custom SVG Sparklines
- **Motion & Interaction**: Framer Motion + `@dnd-kit/core` + `cmdk` + `sonner`

---

## ⚡ Quick Start

```bash
# 1. Clone repository
git clone https://github.com/dinggasukapaus/admin-template.git
cd admin-template

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
npm run dev        # Start Next.js dev server (Turbopack)
npm run build      # Build optimized production bundle
npm run start      # Start production server
npm run lint       # Run ESLint flat config checks
npm run typecheck  # Run TypeScript strict typecheck
```

---

## 📁 Project Structure

```text
src/
├── app/
│   ├── (auth)/          # Split-screen login, register, 2FA
│   ├── (dashboard)/     # 4 Niche Workspaces + Settings + UI Kit
│   ├── globals.css      # Design tokens (Dark/Light + Bento hairline)
│   └── layout.tsx       # Root fonts & ThemeProvider
├── components/
│   ├── bento/           # BentoGrid, BentoCard, KpiCard, ChartCard, DataTable
│   ├── layout/          # AppSidebar, TopHeader, CommandMenu, ThemeCustomizer
│   ├── providers/       # Theme & Customizer Context (Accent, Density, RTL, i18n)
│   └── ui/              # Radix-based atomic UI primitives
├── config/              # Site branding, navigation, theme presets
├── data/                # Typed mock datasets (ready for API/DB swap)
├── i18n/                # EN / ID localization dictionary
└── lib/                 # Currency, compact numbers, CSV export helpers
```

---

## 📖 Documentation

- Full customization, rebranding, and deployment guide: [docs/DOCUMENTATION.md](./docs/DOCUMENTATION.md)
- Versioning, Changelog & Release SOP: [docs/RELEASE_WORKFLOW.md](./docs/RELEASE_WORKFLOW.md)
- Release history: [CHANGELOG.md](./CHANGELOG.md)

---

## 📄 License

Built by [@dinggasukapaus](https://github.com/dinggasukapaus). Ready for commercial and SaaS boilerplate distribution.
