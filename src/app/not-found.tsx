import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-4 text-center text-[var(--text-primary)]">
      <div className="bento-surface max-w-md p-8">
        <p className="font-mono-tabular text-xs font-medium text-[var(--accent-primary)]">
          ERROR 404
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">
          Workspace route not found
        </h1>
        <p className="mt-2 text-xs text-[var(--text-secondary)]">
          The page you are looking for does not exist or has been moved to another route.
        </p>
        <Button asChild size="sm" className="mt-6">
          <Link href="/">
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}
