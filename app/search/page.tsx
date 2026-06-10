import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchContent } from "./SearchContent";

export const metadata: Metadata = {
  title: "Search",
  description: "Search posts, pitfalls, and projects",
};

export default function SearchPage() {
  return (
    <Suspense fallback={
      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-[28px] font-bold leading-tight text-text-primary">
          Search
        </h1>
        <div className="mt-6 h-12 w-full max-w-xl animate-pulse rounded-lg border border-white/[0.06] bg-bg-surface" />
        <p className="mt-4 text-sm text-text-muted">Loading search...</p>
      </main>
    }>
      <SearchContent />
    </Suspense>
  );
}
