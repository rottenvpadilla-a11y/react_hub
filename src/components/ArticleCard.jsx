import TopicPill from "./TopicPill";

const iconMap = {
  Zap: "⚡",
  Anchor: "⚓",
  Server: "🖥️",
  Sparkles: "✨",
  Accessibility: "♿",
  GitBranch: "🌿",
  Palette: "🎨",
  Smartphone: "📱",
};

const colorStyles = {
  "from-purple-500 to-indigo-600": {
    cardBg: "bg-gradient-to-br from-[#24175f] to-[#100e28]",
    bg: "bg-violet-600/20",
    avatarBg: "bg-violet-600",
    iconBg: "bg-gradient-to-r from-purple-500 to-indigo-600 text-white",
  },
  "from-blue-400 to-cyan-500": {
    cardBg: "bg-gradient-to-br from-[#11203a] to-[#08101f]",
    bg: "bg-blue-600/20",
    avatarBg: "bg-cyan-500",
    iconBg: "bg-gradient-to-r from-blue-400 to-cyan-500 text-white",
  },
  "from-emerald-400 to-teal-500": {
    cardBg: "bg-gradient-to-br from-[#0b3224] to-[#071014]",
    bg: "bg-emerald-600/20",
    avatarBg: "bg-emerald-600",
    iconBg: "bg-gradient-to-r from-emerald-400 to-teal-500 text-white",
  },
  "from-orange-400 to-red-500": {
    cardBg: "bg-gradient-to-br from-[#3e1e0e] to-[#100c16]",
    bg: "bg-orange-600/20",
    avatarBg: "bg-orange-500",
    iconBg: "bg-gradient-to-r from-orange-400 to-red-500 text-white",
  },
  "from-pink-400 to-rose-500": {
    cardBg: "bg-gradient-to-br from-[#3c1735] to-[#100b18]",
    bg: "bg-pink-600/20",
    avatarBg: "bg-pink-500",
    iconBg: "bg-gradient-to-r from-pink-400 to-rose-500 text-white",
  },
  "from-violet-500 to-purple-600": {
    cardBg: "bg-gradient-to-br from-[#24175f] to-[#140e27]",
    bg: "bg-violet-600/20",
    avatarBg: "bg-violet-500",
    iconBg: "bg-gradient-to-r from-violet-500 to-purple-600 text-white",
  },
  "from-yellow-400 to-amber-500": {
    cardBg: "bg-gradient-to-br from-[#3e2a13] to-[#100d12]",
    bg: "bg-yellow-600/20",
    avatarBg: "bg-amber-500",
    iconBg: "bg-gradient-to-r from-yellow-400 to-amber-500 text-white",
  },
  "from-cyan-400 to-blue-500": {
    cardBg: "bg-gradient-to-br from-[#0c2f3b] to-[#060b14]",
    bg: "bg-cyan-600/20",
    avatarBg: "bg-blue-500",
    iconBg: "bg-gradient-to-r from-cyan-400 to-blue-500 text-white",
  },
};

const ArticleCard = ({ article, variant = "featured" }) => {
  const style =
    colorStyles[article.color] || colorStyles["from-purple-500 to-indigo-600"];
  const icon = iconMap[article.icon] || article.icon?.charAt(0) || "📄";

  if (variant === "compact") {
    return (
      <div className="rounded-3xl border border-white/10 bg-[#0b1123] p-5 shadow-black/10 shadow-sm">
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-12 h-12 rounded-3xl ${style.iconBg} flex items-center justify-center text-lg`}
          >
            {icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-white leading-snug truncate">
              {article.title}
            </h3>
            <p className="text-xs text-slate-500 mt-2 truncate">
              {article.author}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {article.tags?.slice(0, 2).map((tag) => (
            <TopicPill key={tag} label={tag} />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "highlight") {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-[#111827] p-6 shadow-black/20 shadow-sm">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div
            className={`w-12 h-12 rounded-3xl ${style.iconBg} flex items-center justify-center text-xl`}
          >
            {icon}
          </div>
          <span className="text-[11px] uppercase tracking-[0.28em] text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
            {article.difficulty}
          </span>
        </div>

        <h3 className="text-xl font-semibold text-white mb-3 leading-tight">
          {article.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed mb-6">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-3xl ${style.avatarBg} flex items-center justify-center text-sm font-bold text-white`}
            >
              {article.author?.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-white">{article.author}</p>
              <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">
                {article.role}
              </p>
            </div>
          </div>
          <span className="flex items-center gap-2 text-xs text-slate-400">
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {article.readTime}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-[2rem] border border-white/10 bg-[#14162a] p-8 shadow-black/20 shadow-sm relative overflow-hidden`}
    >
      <div
        className={`absolute top-0 left-0 w-36 h-36 ${style.bg} rounded-full blur-3xl opacity-30 -translate-x-10 -translate-y-10 pointer-events-none`}
      />

      <div className="relative">
        <div className="flex items-start justify-between mb-6">
          <div
            className={`w-14 h-14 rounded-[1.75rem] ${style.iconBg} flex items-center justify-center text-2xl`}
          >
            {icon}
          </div>
          <span className="text-[11px] uppercase tracking-[0.28em] text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
            {article.difficulty}
          </span>
        </div>

        <h3 className="text-2xl font-semibold text-white mb-4 leading-tight">
          {article.title}
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed mb-8">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-3xl ${style.avatarBg} flex items-center justify-center text-sm font-bold text-white`}
            >
              {article.author?.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-white">{article.author}</p>
              <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">
                {article.role}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {article.readTime}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
