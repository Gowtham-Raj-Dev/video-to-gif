import type { Metadata } from "next";
import { NotFoundRedirect } from "./not-found-redirect";

export const metadata: Metadata = {
  title: "404 — Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-px flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
      <span className="font-display text-7xl font-bold tracking-tight text-accent sm:text-8xl">
        404
      </span>
      <h1 className="mt-6 font-display text-2xl font-bold">Page not found</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved. Let&apos;s get you
        back to editing.
      </p>
      <NotFoundRedirect />
    </section>
  );
}
