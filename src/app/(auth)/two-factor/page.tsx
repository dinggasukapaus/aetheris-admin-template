"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TwoFactorPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] text-[var(--accent-primary)]">
        <ShieldCheck className="h-5 w-5" />
      </div>

      <div>
        <h1 className="text-xl font-semibold tracking-tight">Two-Factor Verification</h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Enter the 6-digit authentication code from your authenticator app.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("2FA verified.");
          router.push("/");
        }}
        className="space-y-4 text-xs"
      >
        <Input
          maxLength={6}
          defaultValue="482910"
          className="text-center font-mono-tabular text-lg tracking-[0.4em]"
          required
        />
        <Button type="submit" className="w-full">
          Verify & Continue
        </Button>
      </form>

      <p className="text-center text-xs text-[var(--text-muted)]">
        <Link href="/login" className="hover:underline">
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}
