import { useEffect, useMemo, useRef, useState } from "react";
import data from "../data/reactBlogs.json";
import ArticleCard from "../components/ArticleCard";

const Articles = ({ searchQuery, setSearchQuery }) => {
  const [query, setQuery] = useState(searchQuery || "");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const searchInputRef = useRef(null);

  useEffect(() => {
    setQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  const topics = useMemo(
    () => [
      "All",
      ...Array.from(new Set(data.map((article) => article.category))),
    ],
    [],
  );

  const filteredArticles = useMemo(() => {
    const value = query.trim().toLowerCase();

    return data.filter((article) => {
      const topicMatch =
        selectedTopic === "All" || article.category === selectedTopic;
      if (!topicMatch) return false;

      if (!value) return true;

      const text = [
        article.title,
        article.author,
        article.role,
        article.category,
        article.excerpt,
        ...(article.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(value);
    });
  }, [query, selectedTopic]);

  const featuredArticle = filteredArticles[0];
  const otherArticles = filteredArticles.slice(1);
  const leftBottomArticles = otherArticles.slice(0, 2);
  const rightTopArticles = otherArticles.slice(2, 4);
  const highlightArticle = otherArticles[4];
  const rightBottomArticles = otherArticles.slice(5);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-white">All Articles</h1>
            <p className="mt-1 text-sm text-slate-400">
              Search and filter guides from the ReactHub collection.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-3xl border border-white/10 bg-[#131a2d] px-4 py-3 text-sm text-slate-200">
            <svg
              className="w-4 h-4 text-slate-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 9l3 3-3 3"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 15h3"
              />
            </svg>
            <span className="text-slate-100 font-medium">Filters</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="relative flex-1 min-w-0">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              ref={searchInputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, authors, or tags..."
              className="w-full rounded-3xl border border-white/10 bg-[#0c1221] py-4 pl-12 pr-4 text-sm text-slate-200 placeholder:text-slate-500 outline-none transition focus:border-violet-500"
            />
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#08111e] p-4 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.8)]">
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.32em] text-slate-500">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-violet-500" />
              Filter by topic
            </div>
            <div className="flex flex-wrap gap-3">
              {topics.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-violet-500 text-white"
                        : "bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#071017]/80 p-5 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.8)]">
        <p className="text-sm text-slate-400">
          Showing{" "}
          <span className="text-slate-100 font-semibold">
            {filteredArticles.length}
          </span>{" "}
          of <span className="text-slate-100 font-semibold">{data.length}</span>{" "}
          articles
        </p>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-[#111827] p-12 text-center text-slate-400">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/5 text-slate-500">
            <svg
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-white">
            No articles found
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Try adjusting your search or filters
          </p>
          <button
            onClick={() => setQuery("")}
            className="mt-6 rounded-2xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-[minmax(420px,0.95fr)_minmax(420px,1.05fr)]">
          <div className="grid gap-4">
            {featuredArticle ? (
              <ArticleCard article={featuredArticle} variant="featured" />
            ) : null}
            {leftBottomArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                variant="compact"
              />
            ))}
          </div>

          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {rightTopArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="compact"
                />
              ))}
            </div>
            {highlightArticle ? (
              <ArticleCard article={highlightArticle} variant="highlight" />
            ) : null}
            <div className="grid gap-4 sm:grid-cols-2">
              {rightBottomArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="compact"
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Articles;
