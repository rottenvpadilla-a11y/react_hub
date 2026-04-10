import data from "../data/reactBlogs.json";

const contributorColors = [
  "from-orange-500 to-rose-500",
  "from-pink-500 to-violet-500",
  "from-cyan-500 to-blue-500",
  "from-emerald-400 to-teal-500",
  "from-sky-500 to-indigo-500",
  "from-fuchsia-500 to-purple-500",
];

const authorsMap = new Map();

data.forEach((article, index) => {
  if (!authorsMap.has(article.author)) {
    const initials = article.author
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2);

    authorsMap.set(article.author, {
      name: article.author,
      role: article.role,
      initials,
      color: contributorColors[index % contributorColors.length],
    });
  }
});

const contributors = Array.from(authorsMap.values()).slice(0, 4);

const stats = {
  articles: data.length,
  authors: authorsMap.size,
  topics: new Set(data.map((article) => article.category)).size,
  tags: new Set(data.flatMap((article) => article.tags || [])).size,
};

const About = () => {
  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-white/10 bg-[#0b1225] p-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.65)]">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-5">
            <div className="grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-violet-500 to-sky-500 text-4xl font-bold text-white shadow-lg shadow-sky-500/20">
              R
            </div>
            <div>
              <h1 className="text-4xl font-semibold text-white">ReactHub</h1>
              <p className="mt-2 text-slate-400">
                Advanced React Learning Platform
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/10 bg-[#111827] p-5 text-center shadow-[0_25px_60px_-40px_rgba(0,0,0,0.75)]">
          <p className="text-3xl font-semibold text-white">{stats.articles}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-500">
            Articles
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[#111827] p-5 text-center shadow-[0_25px_60px_-40px_rgba(0,0,0,0.75)]">
          <p className="text-3xl font-semibold text-white">{stats.authors}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-500">
            Authors
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[#111827] p-5 text-center shadow-[0_25px_60px_-40px_rgba(0,0,0,0.75)]">
          <p className="text-3xl font-semibold text-white">{stats.topics}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-500">
            Topics
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-[#111827] p-5 text-center shadow-[0_25px_60px_-40px_rgba(0,0,0,0.75)]">
          <p className="text-3xl font-semibold text-white">{stats.tags}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-500">
            Tags
          </p>
        </div>
      </div>

      <div className="space-y-8">
        <div className="rounded-[2rem] border border-white/10 bg-[#0b1225] p-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.65)]">
          <h2 className="text-2xl font-semibold text-white">About</h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            ReactHub is a curated platform for learning advanced React concepts.
            We collaborate with React core team members and industry experts to
            bring you in-depth tutorials, real-world patterns, and insider
            knowledge about the React ecosystem.
          </p>
          <p className="mt-4 text-slate-400 leading-relaxed">
            Whether you're mastering hooks, exploring concurrent features, or
            building production applications, our content is designed to
            accelerate your journey from intermediate to expert React developer.
          </p>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-white">Contributors</h3>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {contributors.map((contributor) => (
              <div
                key={contributor.name}
                className="rounded-3xl border border-white/10 bg-[#111827] p-5 shadow-[0_25px_60px_-40px_rgba(0,0,0,0.75)]"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`h-16 w-16 rounded-3xl bg-gradient-to-br ${contributor.color} flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-black/20`}
                  >
                    {contributor.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      {contributor.name}
                    </p>
                    <p className="text-sm text-slate-400">{contributor.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#3b2076] to-[#130e2b] p-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.65)]">
          <h3 className="text-2xl font-semibold text-white">Get in Touch</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <span className="grid h-12 w-12 place-items-center rounded-3xl bg-white/10 text-xl text-slate-100">
                ✉️
              </span>
              <div>
                <p className="font-semibold text-white">hello@reacthub.dev</p>
                <p className="text-sm text-slate-400">Email</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <span className="grid h-12 w-12 place-items-center rounded-3xl bg-white/10 text-xl text-slate-100">
                📍
              </span>
              <div>
                <p className="font-semibold text-white">San Francisco, CA</p>
                <p className="text-sm text-slate-400">Location</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <span className="grid h-12 w-12 place-items-center rounded-3xl bg-white/10 text-xl text-slate-100">
                🕒
              </span>
              <div>
                <p className="font-semibold text-white">Mon-Fri, 9am-6pm PST</p>
                <p className="text-sm text-slate-400">Office Hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
