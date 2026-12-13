"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRightIcon } from "@/components/Icons";

export function NotFoundRedirect() {
  const router = useRouter();
  const [left, setLeft] = useState(3);

  useEffect(() => {
    const tick = window.setInterval(() => setLeft((p) => (p <= 1 ? 0 : p - 1)), 1000);
    const timer = window.setTimeout(() => router.replace("/"), 3000);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(timer);
    };
  }, [router]);

  return (
    <>
      <p className="mt-3 text-xs text-muted" aria-live="polite">
        Redirecting to homepage in {left}s…
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">
          Back Home <ArrowRightIcon className="h-4 w-4" />
        </Link>
        <Link href="/tools/" className="btn-ghost">
          Browse Tools
        </Link>
      </div>
    </>
  );
}
