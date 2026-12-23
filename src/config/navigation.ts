export interface NavItem {
  titleKey: string;
  fallbackTitle: string;
  href: string;
  icon: string;
  badge?: string;
  shortcut?: string;
}

export interface NavGroup {
  groupKey: string;
  fallbackGroup: string;
  items: NavItem[];
}

export const navigationConfig: NavGroup[] = [
  {
    groupKey: "nav.dashboards",
    fallbackGroup: "Workspaces",
    items: [
      {
        titleKey: "nav.ai",
        fallbackTitle: "AI & LLM Ops",
        href: "/",
        icon: "Sparkles",
        badge: "Live",
        shortcut: "G A",
      },
      {
        titleKey: "nav.fintech",
        fallbackTitle: "Fintech & RevOps",
        href: "/fintech",
        icon: "Wallet",
        shortcut: "G F",
      },
      {
        titleKey: "nav.ecommerce",
        fallbackTitle: "E-Commerce",
        href: "/ecommerce",
        icon: "ShoppingBag",
        shortcut: "G E",
      },
      {
        titleKey: "nav.crm",
        fallbackTitle: "CRM & Kanban",
        href: "/crm",
        icon: "Kanban",
        badge: "5",
        shortcut: "G C",
      },
    ],
  },
  {
    groupKey: "nav.platform",
    fallbackGroup: "Platform",
    items: [
      {
        titleKey: "nav.uiKit",
        fallbackTitle: "UI Kit Showcase",
        href: "/ui-kit",
        icon: "Layers",
        shortcut: "G U",
      },
      {
        titleKey: "nav.settings",
        fallbackTitle: "Settings & RBAC",
        href: "/settings",
        icon: "Settings",
        shortcut: "G S",
      },
    ],
  },
  {
    groupKey: "nav.auth",
    fallbackGroup: "Auth & System",
    items: [
      {
        titleKey: "nav.login",
        fallbackTitle: "Sign In",
        href: "/login",
        icon: "LogIn",
      },
      {
        titleKey: "nav.register",
        fallbackTitle: "Create Account",
        href: "/register",
        icon: "UserPlus",
      },
      {
        titleKey: "nav.twoFactor",
        fallbackTitle: "2FA Verification",
        href: "/two-factor",
        icon: "ShieldCheck",
      },
      {
        titleKey: "nav.notFound",
        fallbackTitle: "404 Page",
        href: "/missing-page-demo",
        icon: "AlertTriangle",
      },
    ],
  },
];
