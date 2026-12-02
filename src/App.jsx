import { lazy, Suspense, useEffect, useState } from "react";
import IntroPage from "./pages/IntroPage.jsx";
import PortfolioLoader from "./components/PortfolioLoader.jsx";

const PortfolioShell = lazy(() => import("./components/PortfolioShell.jsx"));
const BOOT_LOADER_DURATION = 3000;
const BOOT_LOADER_EXIT_DURATION = 340;

function pageFromHash() {
  if (window.location.hash === "#projects") return "projects";
  if (window.location.hash === "#contact") return "contact";
  if (window.location.hash === "#portfolio" || window.location.hash === "#story") return "story";
  return "intro";
}

export default function App() {
  const [page, setPage] = useState(pageFromHash);
  const [theme, setTheme] = useState("light");
  const [bootLoaderVisible, setBootLoaderVisible] = useState(true);
  const [bootLoaderExiting, setBootLoaderExiting] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const displayDuration = BOOT_LOADER_DURATION;
    const exitDuration = reducedMotion ? 0 : BOOT_LOADER_EXIT_DURATION;
    const exitTimer = window.setTimeout(() => setBootLoaderExiting(true), displayDuration);
    const removeTimer = window.setTimeout(
      () => setBootLoaderVisible(false),
      displayDuration + exitDuration,
    );

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const syncWithHistory = () => setPage(pageFromHash());
    window.addEventListener("popstate", syncWithHistory);
    window.addEventListener("hashchange", syncWithHistory);
    return () => {
      window.removeEventListener("popstate", syncWithHistory);
      window.removeEventListener("hashchange", syncWithHistory);
    };
  }, []);

  function navigate(nextPage) {
    const hash = nextPage === "story" ? "#portfolio" : nextPage === "intro" ? "#intro" : `#${nextPage}`;
    window.history.pushState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
    setPage(nextPage);
    window.scrollTo(0, 0);
  }

  function toggleTheme() {
    setTheme((current) => current === "light" ? "dark" : "light");
  }

  return (
    <>
      <Suspense fallback={bootLoaderVisible ? null : <PortfolioLoader />}>
        {page === "intro"
          ? <IntroPage onOpen={() => navigate("story")} onNavigate={navigate} theme={theme} onThemeChange={toggleTheme} />
          : <PortfolioShell page={page} onNavigate={navigate} theme={theme} onThemeChange={toggleTheme} isBooting={bootLoaderVisible} />}
      </Suspense>
      {bootLoaderVisible && <PortfolioLoader exiting={bootLoaderExiting} />}
    </>
  );
}
