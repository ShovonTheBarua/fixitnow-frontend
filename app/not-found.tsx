"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  FileText,
  Home,
  PieChart,
  Search,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FloatingIconProps = {
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
  iconClassName?: string;
};

function FloatingIcon({ icon: Icon, className, iconClassName }: FloatingIconProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute hidden size-10 items-center justify-center rounded-xl border bg-background shadow-sm sm:flex",
        className
      )}
    >
      <Icon className={cn("size-4", iconClassName)} />
    </div>
  );
}

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6">
      {/* Soft radial glow + dotted grid behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_center,hsl(var(--muted))_0%,transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(hsl(var(--muted-foreground)/0.25)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />

      <div className="relative w-full max-w-xl text-center">
        {/* Floating icons */}
        <FloatingIcon icon={Search} className="-left-6 top-2 text-muted-foreground md:-left-16" />
        <FloatingIcon icon={FileText} className="-left-14 top-24 text-emerald-600 md:-left-28" iconClassName="text-emerald-600" />
        <FloatingIcon icon={Building2} className="-right-2 -top-6 md:-right-8" iconClassName="text-blue-600" />
        <FloatingIcon icon={PieChart} className="-right-10 top-20 md:-right-24" iconClassName="text-muted-foreground" />

        <h1 className="bg-linear-to-b from-foreground to-foreground/70 bg-clip-text text-[8rem] font-extrabold leading-none tracking-tighter text-transparent sm:text-[10rem]">
          404
        </h1>

        <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Page not found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-balance text-sm text-muted-foreground sm:text-base">
          We couldn&apos;t find the page you were looking for. It may have been
          moved or deleted, or the link may be incorrect.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/dashboard">
              <Home />
              Back to dashboard
            </Link>
          </Button>
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft />
            Go back
          </Button>
        </div>
      </div>
    </main>
  );
}