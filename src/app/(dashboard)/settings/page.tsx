"use client";

import * as React from "react";
import { Copy, Key, Plus, Shield, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { BentoCard } from "@/components/bento/bento-grid";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { siteConfig } from "@/config/site";

const teamMembers = [
  { name: "Elena Vance", email: "elena@aetheris.dev", role: "Owner", initials: "EV", status: "Active" },
  { name: "Marcus Kael", email: "marcus@aetheris.dev", role: "Admin", initials: "MK", status: "Active" },
  { name: "Nadia Putri", email: "nadia@aetheris.dev", role: "Developer", initials: "NP", status: "Active" },
  { name: "Tariq Al-Sayed", email: "tariq@aetheris.dev", role: "Viewer", initials: "TA", status: "Invited" },
];

export default function SettingsPage() {
  const [mfaEnabled, setMfaEnabled] = React.useState(true);
  const [auditLogs, setAuditLogs] = React.useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          Workspace Settings & RBAC
        </h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Manage organization profile, role-based access control, billing plans, and API credentials.
        </p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile">Profile & Security</TabsTrigger>
          <TabsTrigger value="team">Team & RBAC</TabsTrigger>
          <TabsTrigger value="billing">Billing & Plan</TabsTrigger>
          <TabsTrigger value="api">API Keys</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <div className="grid gap-4 md:grid-cols-2">
            <BentoCard title="Personal Profile" subtitle="Update your identity across workspaces">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("Profile settings saved.");
                }}
                className="space-y-4 text-xs"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>{siteConfig.user.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{siteConfig.user.name}</p>
                    <p className="text-[var(--text-muted)]">{siteConfig.user.role}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-medium text-[var(--text-primary)]">Full Name</label>
                  <Input defaultValue={siteConfig.user.name} />
                </div>
                <div className="space-y-1">
                  <label className="font-medium text-[var(--text-primary)]">Email Address</label>
                  <Input defaultValue={siteConfig.user.email} type="email" />
                </div>
                <Button type="submit" size="sm">Save Changes</Button>
              </form>
            </BentoCard>

            <BentoCard title="Security & Compliance" subtitle="Enterprise authentication controls">
              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] p-3">
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">Hardware / TOTP 2FA</p>
                    <p className="text-[var(--text-muted)]">Require two-factor authentication for all sign-ins</p>
                  </div>
                  <Switch checked={mfaEnabled} onCheckedChange={setMfaEnabled} />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] p-3">
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">Immutable Audit Trail</p>
                    <p className="text-[var(--text-muted)]">Stream RBAC & API key events to SIEM</p>
                  </div>
                  <Switch checked={auditLogs} onCheckedChange={setAuditLogs} />
                </div>
              </div>
            </BentoCard>
          </div>
        </TabsContent>

        <TabsContent value="team">
          <BentoCard
            title="Team Members"
            subtitle="Role-based access control directory"
            action={
              <Button size="sm" onClick={() => toast.success("Invite link copied to clipboard.")}>
                <Plus className="h-3.5 w-3.5" />
                Invite Member
              </Button>
            }
          >
            <div className="divide-y divide-[var(--border-hairline)]">
              {teamMembers.map((m) => (
                <div key={m.email} className="flex items-center justify-between py-3 text-xs">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{m.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">{m.name}</p>
                      <p className="text-[var(--text-muted)]">{m.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={m.status === "Active" ? "success" : "warning"}>{m.status}</Badge>
                    <Badge variant="outline" className="gap-1">
                      <Shield className="h-3 w-3" />
                      {m.role}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </BentoCard>
        </TabsContent>

        <TabsContent value="billing">
          <BentoCard title="Enterprise Cloud Plan" subtitle="Active subscription & usage quota">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-[var(--text-primary)]">$299 / month</span>
                  <Badge variant="accent">Active</Badge>
                </div>
                <p className="mt-1 text-[var(--text-muted)]">
                  Includes unlimited team seats, 100M AI gateway tokens, and dedicated SLA.
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => toast.info("Redirecting to billing portal...")}>
                <UserCheck className="h-3.5 w-3.5" />
                Manage Subscription
              </Button>
            </div>
          </BentoCard>
        </TabsContent>

        <TabsContent value="api">
          <BentoCard title="Production API Keys" subtitle="Scoped tokens for SDK & webhook integrations">
            <div className="space-y-3 text-xs">
              {[
                { label: "Primary Gateway Key", prefix: "sk_live_aetheris_9941••••••f82a", scope: "All Workspaces" },
                { label: "Read-Only Analytics", prefix: "sk_read_aetheris_1104••••••c31e", scope: "Telemetry Only" },
              ].map((k) => (
                <div
                  key={k.label}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/40 p-3"
                >
                  <div className="flex items-center gap-2.5">
                    <Key className="h-4 w-4 text-[var(--accent-primary)]" />
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">{k.label}</p>
                      <p className="font-mono-tabular text-[var(--text-muted)]">
                        {k.prefix} · {k.scope}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast.success("Token prefix copied.")}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </Button>
                </div>
              ))}
            </div>
          </BentoCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}
