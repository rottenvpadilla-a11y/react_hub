import CodePreview from "../components/CodePreview";

import data from "../data/reactBlogs.json";

const sampleArticle = data[0] || {};
const sampleCode =
  sampleArticle.codeSnippet ||
  `// Select an article from reactBlogs.json to preview code here.`;
const sampleTemplates = data.slice(0, 4).map((article) => article.title);

const Playground = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">React Playground</h1>
          <p className="mt-1 text-slate-400">
            Experiment with React code in real-time
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Loaded sample article: {sampleArticle.title} by{" "}
            {sampleArticle.author}
          </p>
        </div>

        <button className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-[#131a30] px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-white/20 hover:bg-[#19203c]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            className="h-4 w-4"
          >
            <path
              d="M12 5v14M5 12h14"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Export
        </button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-3xl border border-white/10 bg-[#0d1430] p-5 shadow-[0_25px_60px_-50px_rgba(0,0,0,0.55)]">
            <div className="flex items-center justify-between rounded-3xl bg-[#111a34] px-4 py-3 shadow-inner shadow-black/10">
              <p className="text-sm font-semibold text-slate-100">App.jsx</p>
              <div className="flex items-center gap-2">
                <button className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="h-4 w-4"
                  >
                    <path
                      d="M6 12h12"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button className="inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="h-4 w-4"
                  >
                    <path
                      d="M6 12h12M12 6v12"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-[1.75rem] border border-white/10 bg-[#0b1225] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <CodePreview code={sampleCode} />
            </div>

            <button className="mt-5 w-full rounded-3xl bg-emerald-500 px-5 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400">
              Run Code
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#0d1430] p-5 shadow-[0_25px_60px_-50px_rgba(0,0,0,0.55)]">
            <p className="mb-4 text-sm font-semibold text-slate-100">
              Quick Templates
            </p>
            <div className="flex flex-wrap gap-3">
              {sampleTemplates.map((item) => (
                <button
                  key={item}
                  className="rounded-2xl border border-white/10 bg-[#131a30] px-4 py-2 text-xs font-semibold text-slate-100 transition hover:border-white/20 hover:bg-[#19203c]"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0d1430] p-5 shadow-[0_25px_60px_-50px_rgba(0,0,0,0.55)]">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-slate-100">Preview</p>
            <div className="flex items-center gap-2 rounded-2xl bg-white/5 px-3 py-2 text-xs text-slate-300">
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
          </div>

          <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_20px_60px_-40px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                App.jsx
              </div>
            </div>
            <div className="flex min-h-[340px] items-center justify-center bg-slate-50 px-4 py-6 text-sm text-slate-400">
              Click "Run Code" to see the output
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playground;
