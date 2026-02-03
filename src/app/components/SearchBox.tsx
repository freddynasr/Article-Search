"use client";

import { useMemo, useState } from "react";
import { ARTICLES, type Article } from "../data/articles";
import { HighlightedText } from "./HighlightedText";
import { SearchIcon } from "lucide-react";

export function SearchBox() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ARTICLES;
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <span
          className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"
          aria-hidden
        >
          <SearchIcon />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles..."
          className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-zinc-200 bg-white text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-shadow"
          aria-label="Search articles"
          autoFocus
        />
      </div>

      <div className="mt-6 space-y-4">
        {results.length === 0 ? (
          <p className="text-zinc-500 text-center py-8">
            No articles match &quot;{query}&quot;.
          </p>
        ) : (
          results.map((article) => (
            <ArticleCard key={article.id} article={article} query={query} />
          ))
        )}
      </div>
    </div>
  );
}

function ArticleCard({ article, query }: { article: Article; query: string }) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-lg font-semibold text-zinc-900 mb-2">
        <HighlightedText text={article.title} query={query} />
      </h2>
      <p className="text-zinc-600 text-sm leading-relaxed">
        <HighlightedText text={article.desc} query={query} />
      </p>
    </article>
  );
}

