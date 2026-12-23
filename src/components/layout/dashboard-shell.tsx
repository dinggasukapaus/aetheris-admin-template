"use client";

import * as React from "react";
import { AppSidebar } from "./app-sidebar";
import { TopHeader } from "./top-header";
import { CommandMenu } from "./command-menu";
import { ThemeCustomizer } from "./theme-customizer";
import { Sheet, SheetContent } from "@/components/ui/sheet";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [commandOpen, setCommandOpen] = React.useState(false);
  const [customizerOpen, setCustomizerOpen] = React.useState(false);

  return (
    <div className="flex min-h-screen w-full bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Sidebar */}
      <div className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:shrink-0">
        <AppSidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
        />
      </div>

      {/* Mobile Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[260px] p-0">
          <AppSidebar
            collapsed={false}
            onToggleCollapse={() => {}}
            onNavigate={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          onOpenMobileNav={() => setMobileOpen(true)}
          onOpenCommandMenu={() => setCommandOpen(true)}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />
        <main className="mx-auto w-full max-w-[1600px] flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenCustomizer={() => setCustomizerOpen(true)}
      />
      <ThemeCustomizer
        open={customizerOpen}
        onOpenChange={setCustomizerOpen}
      />
    </div>
  );
}
