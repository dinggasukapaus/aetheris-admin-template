"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Sign in to your Aetheris workspace to continue.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Signed in successfully.");
          router.push("/");
        }}
        className="space-y-4 text-xs"
      >
        <div className="space-y-1.5">
          <label className="font-medium">Work Email</label>
          <Input type="email" defaultValue="elena@aetheris.dev" required />
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="font-medium">Password</label>
            <Link href="/two-factor" className="text-[var(--accent-primary)] hover:underline">
              Use 2FA code
            </Link>
          </div>
          <Input type="password" defaultValue="••••••••••••" required />
        </div>
        <Button type="submit" className="w-full">
          Sign In
        </Button>
      </form>

      <p className="text-center text-xs text-[var(--text-muted)]">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium text-[var(--accent-primary)] hover:underline">
          Create workspace
        </Link>
      </p>
    </div>
  );
}
