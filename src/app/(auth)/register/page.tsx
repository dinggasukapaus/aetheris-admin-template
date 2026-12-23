"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Create workspace</h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Start your 14-day enterprise trial with zero credit card required.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Workspace created.");
          router.push("/");
        }}
        className="space-y-4 text-xs"
      >
        <div className="space-y-1.5">
          <label className="font-medium">Full Name</label>
          <Input placeholder="Elena Vance" required />
        </div>
        <div className="space-y-1.5">
          <label className="font-medium">Work Email</label>
          <Input type="email" placeholder="elena@company.com" required />
        </div>
        <div className="space-y-1.5">
          <label className="font-medium">Password</label>
          <Input type="password" placeholder="Min. 12 characters" required />
        </div>
        <Button type="submit" className="w-full">
          Create Account
        </Button>
      </form>

      <p className="text-center text-xs text-[var(--text-muted)]">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-[var(--accent-primary)] hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
