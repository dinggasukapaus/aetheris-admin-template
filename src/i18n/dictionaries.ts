import type { LocaleCode } from "@/config/theme-presets";

export const dictionaries: Record<LocaleCode, Record<string, string>> = {
  en: {
    "nav.dashboards": "Workspaces",
    "nav.platform": "Platform",
    "nav.auth": "Auth & System",
    "nav.ai": "AI & LLM Ops",
    "nav.fintech": "Fintech & RevOps",
    "nav.ecommerce": "E-Commerce",
    "nav.crm": "CRM & Kanban",
    "nav.uiKit": "UI Kit Showcase",
    "nav.settings": "Settings & RBAC",
    "nav.login": "Sign In",
    "nav.register": "Create Account",
    "nav.twoFactor": "2FA Verification",
    "nav.notFound": "404 Page",
    "header.searchPlaceholder": "Search commands, pages, or records...",
    "header.customize": "Customize",
    "common.exportCsv": "Export CSV",
    "common.all": "All",
    "common.status": "Status",
    "common.search": "Search...",
  },
  id: {
    "nav.dashboards": "Ruang Kerja",
    "nav.platform": "Platform",
    "nav.auth": "Autentikasi & Sistem",
    "nav.ai": "AI & LLM Ops",
    "nav.fintech": "Fintech & RevOps",
    "nav.ecommerce": "E-Commerce",
    "nav.crm": "CRM & Kanban",
    "nav.uiKit": "Pameran UI Kit",
    "nav.settings": "Pengaturan & RBAC",
    "nav.login": "Masuk",
    "nav.register": "Buat Akun",
    "nav.twoFactor": "Verifikasi 2FA",
    "nav.notFound": "Halaman 404",
    "header.searchPlaceholder": "Cari perintah, halaman, atau data...",
    "header.customize": "Kustomisasi",
    "common.exportCsv": "Ekspor CSV",
    "common.all": "Semua",
    "common.status": "Status",
    "common.search": "Cari...",
  },
};

export function translate(locale: LocaleCode, key: string, fallback: string): string {
  return dictionaries[locale]?.[key] ?? fallback;
}
