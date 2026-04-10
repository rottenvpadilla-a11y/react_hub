import data from "../data/reactBlogs.json";
import ArticleCard from "../components/ArticleCard";
import CodePreview from "../components/CodePreview";
import SideFooter from "../components/SideFooter";

const StatCard = ({ icon, value, label }) => (
  <div className="flex-1 bg-[#13161e] rounded-2xl border border-white/5 p-5 flex flex-col items-center gap-1">
    <div className="text-slate-400 mb-1">{icon}</div>
    <span className="text-2xl font-bold text-white">{value}</span>
    <span className="text-xs text-slate-500">{label}</span>
  </div>
);

const Dashboard = () => {
  const articles = data;
  const featuredTitles = [
    "Understanding React Fiber Architecture",
    "Server Components Explained",
  ];
  const featuredSet = new Set(featuredTitles);
  const featuredArticles = articles.filter((article) =>
    featuredSet.has(article.title),
  );
  const recentArticles = articles.filter(
    (article) => !featuredSet.has(article.title),
  );
  const codeSpotlightArticle =
    articles.find((article) => article.title.includes("React 19")) ||
    articles[0];

  const stats = {
    articles: articles.length,
    authors: new Set(articles.map((article) => article.author)).size,
    topics: new Set(articles.map((article) => article.category)).size,
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 px-4 sm:px-6 lg:px-8">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1a1040] via-[#1e1550] to-[#070b18] border border-violet-500/20 p-8 shadow-[0_40px_120px_-45px_rgba(112,63,255,0.4)]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-blue-600/15 rounded-full blur-3xl translate-y-1/3 pointer-events-none" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
            <span className="text-yellow-300">⚡</span>
            New: React 19 Compiler
          </div>
          <h1 className="mt-6 text-5xl font-semibold text-white tracking-tight sm:text-6xl">
            Master Modern React
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Deep dives into React internals, hooks, patterns, and the ecosystem.
            Written by core team members and industry experts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-500">
              Explore Articles
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
            <button className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10">
              Try Playground
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          icon={
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          }
          value="50+"
          label="Articles"
        />
        <StatCard
          icon={
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          }
          value="12"
          label="Authors"
        />
        <StatCard
          icon={
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
              />
            </svg>
          }
          value="8"
          label="Topics"
        />
      </div>

      {/* Featured Deep Dives */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-yellow-400">⭐</span>
          <h2 className="text-sm font-semibold text-white">
            Featured Deep Dives
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {featuredArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              variant="featured"
            />
          ))}
        </div>
      </section>

      {/* Recently Published + Code Spotlight */}
      <div className="flex flex-col gap-6 xl:flex-row">
        <section className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-emerald-400">📈</span>
            <h2 className="text-sm font-semibold text-white">
              Recently Published
            </h2>
          </div>
          <div className="space-y-3">
            {recentArticles.slice(0, 3).map((article) => (
              <ArticleCard key={article.id} article={article} variant="list" />
            ))}
          </div>
        </section>

        <section className="w-full xl:w-72 shrink-0">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-sm font-semibold text-white">Code Spotlight</h2>
          </div>
          <CodePreview
            code={codeSpotlightArticle.codeSnippet || "// No code available"}
          />
        </section>
      </div>

      <SideFooter />
    </div>
  );
};

export default Dashboard;
