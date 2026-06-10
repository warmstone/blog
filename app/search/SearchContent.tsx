"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Fuse, { type FuseResult } from "fuse.js";
import { TagPill } from "@/components/ui/TagPill";

type SearchDoc = {
  type: "article" | "pitfall" | "project";
  title: string;
  description: string;
  url: string;
  tags: string[];
  date: string;
};

const typeLabel: Record<string, string> = {
  article: "article",
  pitfall: "⚠ pitfall",
  project: "project",
};

const typeColor: Record<string, string> = {
  article: "text-accent-link",
  pitfall: "text-accent-warning",
  project: "text-accent-special",
};

export function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [typeFilter, setTypeFilter] = useState(
    searchParams.get("type") ?? "",
  );
  const [docs, setDocs] = useState<SearchDoc[]>([]);
  const [fuse, setFuse] = useState<Fuse<SearchDoc> | null>(null);
  const [results, setResults] = useState<FuseResult<SearchDoc>[]>([]);

  // Load index
  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => r.json())
      .then((data: SearchDoc[]) => {
        setDocs(data);
        const f = new Fuse(data, {
          keys: [
            { name: "title", weight: 4 },
            { name: "tags", weight: 3 },
            { name: "description", weight: 2 },
            { name: "body", weight: 1 },
          ],
          threshold: 0.3,
          includeMatches: true,
        });
        setFuse(f);
      });
  }, []);

  // Search
  const doSearch = useCallback(
    (q: string, type: string) => {
      if (!fuse) return;
      let items = q.trim()
        ? fuse.search(q).map((r) => r.item)
        : docs;
      if (type) {
        items = items.filter((d) => d.type === type);
      }
      setResults(
        items.map((item) => ({
          item,
          refIndex: 0,
          score: 0,
        })),
      );

      // Sync URL
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      if (type) params.set("type", type);
      router.replace(
        `/search${params.toString() ? "?" + params.toString() : ""}`,
        { scroll: false },
      );
    },
    [fuse, docs, router],
  );

  useEffect(() => {
    doSearch(query, typeFilter);
  }, [fuse, query, typeFilter, doSearch]);

  const allTags = Array.from(
    new Set(docs.flatMap((d) => d.tags)),
  ).sort();

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-[28px] font-bold leading-tight text-text-primary">
        Search
      </h1>

      {/* Search input */}
      <div className="mt-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts, pitfalls, projects..."
          className="w-full max-w-xl rounded-lg border border-white/[0.06] bg-bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-link focus:outline-none"
          autoFocus
        />
      </div>

      {/* Type filter */}
      <div className="mt-4 flex flex-wrap gap-2">
        {["", "article", "pitfall", "project"].map((type) => (
          <button
            key={type}
            onClick={() => setTypeFilter(type)}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors duration-150 ${
              typeFilter === type
                ? "border-accent-link/30 bg-accent-link/15 text-accent-link"
                : "border-white/5 bg-bg-muted text-text-muted hover:bg-bg-elevated hover:text-text-body"
            }`}
          >
            {type || "all"}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="mt-8">
        {results.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-text-muted">
              {docs.length === 0
                ? "Loading index..."
                : query.trim()
                  ? `No results for "${query}"`
                  : "Start typing to search"}
            </p>
            {!query.trim() && allTags.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs text-text-muted">
                  Popular tags:
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {allTags.slice(0, 10).map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="font-mono text-xs text-accent-link underline-offset-3 hover:text-text-primary"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <p className="mb-4 text-xs text-text-muted">
              {results.length} result{results.length !== 1 ? "s" : ""}
            </p>
            <div className="space-y-4">
              {results.map(({ item }) => (
                <article
                  key={item.url}
                  className="rounded-xl px-4 py-5 transition-colors duration-150 hover:bg-bg-surface"
                >
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    <span className={typeColor[item.type]}>
                      {typeLabel[item.type]}
                    </span>
                    <span>·</span>
                    <time>{item.date}</time>
                  </div>
                  <h2 className="mt-1 text-base font-semibold">
                    <Link
                      href={item.url}
                      className="text-text-primary hover:text-accent-link hover:no-underline"
                    >
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm text-text-muted line-clamp-2">
                    {item.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {item.tags.map((tag) => (
                      <TagPill key={tag} tag={tag} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
