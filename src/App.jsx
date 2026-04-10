import { useState } from "react";
import Layout from "./components/Layout";
import Articles from "./pages/Articles";
import Dashboard from "./pages/Dashboard";
import Playground from "./pages/Playground";
import About from "./pages/About";

const navItems = [
  {
    key: "Dashboard",
    label: "Dashboard",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 4h16v16H4z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 12h16M12 4v16"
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
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 6h8M8 10h8M8 14h8M8 18h8M6 4h12v16H6z"
        />
      </svg>
    ),
  },
  {
    key: "Playground",
    label: "Playground",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 8h10M7 12h10M7 16h10"
        />
      </svg>
    ),
  },
  {
    key: "About",
    label: "About",
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 12a4 4 0 100-8 4 4 0 000 8z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 20a6 6 0 0112 0"
        />
      </svg>
    ),
  },
];

function App() {
  const [page, setPage] = useState("Articles");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearchClick = () => {
    setPage("Articles");
    setSearchOpen(true);
  };

  const handleSearchSubmit = (value) => {
    setSearchQuery(value);
    setPage("Articles");
    setSearchOpen(false);
  };

  return (
    <Layout
      title={page}
      navItems={navItems}
      selectedPage={page}
      onNavItemClick={setPage}
      onSearchClick={handleSearchClick}
      searchOpen={searchOpen}
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      onSearchSubmit={handleSearchSubmit}
      onSearchClose={() => setSearchOpen(false)}
    >
      {page === "Dashboard" ? (
        <Dashboard />
      ) : page === "Articles" ? (
        <Articles searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      ) : page === "Playground" ? (
        <Playground />
      ) : (
        <About />
      )}
    </Layout>
  );
}

export default App;
