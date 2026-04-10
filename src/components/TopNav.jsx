const TopNav = ({
  title = "Dashboard",
  onSearchClick,
  searchOpen,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onSearchClose,
}) => {
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5">
      <div className="flex items-center gap-3">
        <h1 className="text-white font-semibold text-base tracking-tight">
          {title}
        </h1>
        <span className="text-xs bg-white/10 text-slate-400 px-2 py-0.5 rounded-full font-mono">
          v18.3.0
        </span>
      </div>
      <div className="flex items-center gap-3">
        {/* Search */}
        {searchOpen ? (
          <div className="relative">
            <input
              autoFocus
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  onSearchSubmit(searchQuery);
                } else if (event.key === "Escape") {
                  onSearchClose();
                }
              }}
              placeholder="Search articles..."
              className="w-64 rounded-2xl border border-white/10 bg-[#090f1b] py-2.5 pl-3 pr-10 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-violet-500"
            />
            <button
              type="button"
              onClick={onSearchClose}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
            >
              ✕
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-slate-400 hover:border-white/20 hover:bg-white/10 transition-colors"
            aria-label="Open search"
            onClick={onSearchClick}
          >
            <svg
              className="w-3.5 h-3.5"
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
            <span className="text-xs">Search...</span>
            <span className="text-xs bg-white/10 px-1.5 py-0.5 rounded text-slate-500 font-mono">
              ⌘K
            </span>
          </button>
        )}
        {/* Bell */}
        <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors relative">
          <svg
            className="w-4 h-4 text-slate-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
        </button>
        {/* Avatar */}
        <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-blue-600 rounded-lg flex items-center justify-center text-xs font-bold text-white">
          JD
        </div>
      </div>
    </div>
  );
};

export default TopNav;
