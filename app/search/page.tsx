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
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="font-mono text-2xl font-bold text-text-primary">
          $ grep -r &quot;...&quot; ./
        </h1>
        <div className="mt-6 h-12 w-full max-w-xl animate-pulse border border-bg-muted bg-bg-surface" />
        <p className="mt-4 font-mono text-sm text-text-muted">Loading search...</p>
      </main>
    }>
      <SearchContent />
    </Suspense>
  );
}
