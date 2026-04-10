import TopNav from "./TopNav";

const Layout = ({
  title = "Dashboard",
  children,
  navItems = [],
  selectedPage,
  onNavItemClick,
  onSearchClick,
  searchOpen,
  searchQuery,
  onSearchQueryChange,
  onSearchSubmit,
  onSearchClose,
}) => {
  const defaultItems = [
    {
      key: "Dashboard",
      label: "Dashboard",
      icon: (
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
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      ),
    },
    {
      key: "Articles",
      label: "Articles",
      icon: (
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
            d="M8 6h13M8 12h13M8 18h13M4 6h.01M4 12h.01M4 18h.01"
          />
        </svg>
      ),
    },
  ];

  const items = navItems.length ? navItems : defaultItems;

  return (
    <div className="min-h-screen bg-[#070b18] text-slate-100 font-sans">
      <div className="flex min-h-screen">
        <aside className="hidden xl:flex flex-col items-center w-24 shrink-0 bg-[#090f1b] border-r border-white/10 py-6 px-2 shadow-inner shadow-black/20">
          <div className="w-14 h-14 rounded-[1.9rem] bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white text-xl shadow-2xl shadow-sky-500/30">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 7h16M4 12h10M4 17h16"
              />
            </svg>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 w-full">
            {items.map((item) => {
              const isActive = selectedPage === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  title={item.label}
                  onClick={() => onNavItemClick?.(item.key)}
                  className={`w-full h-14 rounded-[1.9rem] flex items-center justify-center transition-all ${
                    isActive
                      ? "bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
                      : "text-slate-500 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.icon}
                </button>
              );
            })}
          </div>

          <div className="mt-auto w-full">
            <button className="w-full h-14 rounded-[1.9rem] flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/5 transition-all">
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
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.8}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>
        </aside>

        <div className="flex-1">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <TopNav
              title={title}
              onSearchClick={onSearchClick}
              searchOpen={searchOpen}
              searchQuery={searchQuery}
              onSearchQueryChange={onSearchQueryChange}
              onSearchSubmit={onSearchSubmit}
              onSearchClose={onSearchClose}
            />
            <main className="mt-6 space-y-8">{children}</main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
