import React, { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";
import { Routes, Route, useLocation, Link, BrowserRouter } from "react-router-dom";
import { Menu, X, Moon, Sun, Volume2, VolumeX, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Skills from "@/pages/Skills";
import Projects from "@/pages/Projects";
import ProjectDetail from "@/pages/ProjectDetail";
import Contact from "@/pages/Contact";
import Guide from "@/pages/Guide";
import SiteFooter from "@/components/SiteFooter";
import ShareMenuFab from "@/components/ShareMenuFab";
import { useInteractionSounds } from "@/hooks/useInteractionSounds";
import Blog from "@/pages/Blog";
import BlogDetail from "@/pages/BlogDetail";
import Noise from "@/components/Noise";
import { getPageMetadata } from "@/seo/metadata";

const SOUND_ENABLED_KEY = "interaction-sounds-enabled";

const setMetaContent = (attribute: "name" | "property", key: string, content: string) => {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }

  meta.content = content;
};

const RouteMetadata = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = getPageMetadata(pathname);
    document.title = metadata.title;
    setMetaContent("name", "description", metadata.description);
    setMetaContent("name", "robots", metadata.robots);
    setMetaContent("property", "og:type", metadata.openGraphType);
    setMetaContent("property", "og:url", metadata.canonicalUrl);
    setMetaContent("property", "og:title", metadata.title);
    setMetaContent("property", "og:description", metadata.description);
    setMetaContent("property", "og:site_name", "JoshTheFrontendGuy");
    setMetaContent("property", "og:image", metadata.image);
    setMetaContent(
      "property",
      "og:image:alt",
      metadata.imageAlt,
    );
    setMetaContent("name", "twitter:card", metadata.twitterCard);
    setMetaContent("name", "twitter:url", metadata.canonicalUrl);
    setMetaContent("name", "twitter:title", metadata.title);
    setMetaContent("name", "twitter:description", metadata.description);
    setMetaContent("name", "twitter:image", metadata.image);
    setMetaContent(
      "name",
      "twitter:image:alt",
      metadata.imageAlt,
    );

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = metadata.canonicalUrl;
  }, [pathname]);

  return null;
};

const NotFound = () => (
  <section className="page-route-gutter flex min-h-[60vh] flex-col items-start justify-center py-16">
    <span className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
      404 · Page not found
    </span>
    <h1 className="mb-4 font-display text-3xl font-bold text-primary dark:text-white md:text-5xl">
      This page doesn&apos;t exist.
    </h1>
    <p className="mb-7 max-w-lg text-sm leading-relaxed text-gray-500 dark:text-gray-400">
      The link may be outdated, or the page may have moved. Head back to explore Joshua&apos;s
      projects and frontend development work.
    </p>
    <Link
      to="/"
      className="border-b border-current pb-1 text-sm font-semibold text-primary dark:text-white"
    >
      Back to the homepage
    </Link>
  </section>
);

const ThemeToggle = ({
  isDark,
  toggleTheme,
}: {
  isDark: boolean;
  toggleTheme: () => void;
}) => {
  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 xl:p-2.5 2xl:p-3 rounded-full bg-white dark:bg-surface-dark shadow-lg hover:scale-105 transition-transform border border-border-light dark:border-border-dark text-primary dark:text-white"
      aria-label="Toggle Theme"
    >
      {isDark ? <Sun size={18} className="2xl:hidden" /> : <Moon size={18} className="2xl:hidden" />}
      {isDark ? <Sun size={20} className="hidden 2xl:block" /> : <Moon size={20} className="hidden 2xl:block" />}
    </button>
  );
};

type SidebarProps = {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (v: boolean) => void;
  isDark: boolean;
  toggleTheme: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
};

const Sidebar = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  isDark,
  toggleTheme,
  soundEnabled,
  setSoundEnabled,
}: SidebarProps) => {
  const location = useLocation();
  const [topbarHidden, setTopbarHidden] = useState(false);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const distance = currentScrollY - previousScrollY;

      if (currentScrollY < 24 || distance < -3) {
        setTopbarHidden(false);
      } else if (distance > 3 && currentScrollY > 72 && !mobileMenuOpen) {
        setTopbarHidden(true);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];
  const isCurrentPage = (path: string) =>
    location.pathname === path || (path !== "/" && location.pathname.startsWith(`${path}/`));

  return (
    <>
      <header className={`site-topbar${topbarHidden && !mobileMenuOpen ? " is-hidden" : ""}`}>
        <div className="site-topbar-group site-topbar-main">
          <Noise />
          <Link to="/" aria-label="Joshua Adekunle home" className="site-topbar-mobile-brand">JA<span>.</span></Link>
          <nav className="site-topbar-nav" aria-label="Main navigation">
            {links.filter((link) => link.name !== "Contact").map((link) => (
              <Link
                key={link.name}
                to={link.path}
                aria-current={isCurrentPage(link.path) ? "page" : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`site-topbar-link ${isCurrentPage(link.path) ? "is-active" : ""}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
        <Link to="/" aria-label="Joshua Adekunle home" className="site-topbar-group site-topbar-brand">JA<span>.</span></Link>
        <div className="site-topbar-group site-topbar-actions">
          <button
            type="button"
            className="site-topbar-icon"
            aria-label={soundEnabled ? "Mute interface sounds" : "Enable interface sounds"}
            aria-pressed={soundEnabled}
            onClick={() => setSoundEnabled(!soundEnabled)}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>
          <button
            type="button"
            className="site-topbar-icon"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Link className="site-topbar-contact" to="/contact">Contact <ArrowUpRight size={13} /></Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="site-topbar-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="site-mobile-menu md:hidden fixed inset-0 z-30 bg-background-light dark:bg-background-dark pt-20 px-5 h-full">
          <Noise />
          <nav className="flex flex-col gap-6 font-display py-4">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isCurrentPage(link.path) ? "page" : undefined}
                className={`mobile-nav-link transition-colors text-xl ${
                  isCurrentPage(link.path)
                    ? "mobile-nav-link-active font-bold text-primary dark:text-white"
                    : "font-medium text-gray-400 hover:text-primary dark:hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Theme toggle INSIDE menu only on mobile */}
            <div className="mt-auto pt-5 border-t border-border-light dark:border-border-dark">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">
                  Theme
                </span>
                <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
              </div>
            </div>
          </nav>
        </div>
      )}

    </>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const AppShell = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabledState] = useState(true);
  useEffect(() => {
    setSoundEnabledState(window.localStorage.getItem(SOUND_ENABLED_KEY) !== "false");
  }, []);
  const setSoundEnabled = (enabled: boolean) => {
    window.localStorage.setItem(SOUND_ENABLED_KEY, String(enabled));
    setSoundEnabledState(enabled);
  };
  const { isDark, toggleTheme } = useTheme();
  useInteractionSounds(soundEnabled);

  return (
    <div className="app-shell min-h-screen flex flex-col md:flex-row">
      {/* Global Noise background: fixed to viewport */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Noise
          patternSize={50}
          patternScaleX={1.2}
          patternScaleY={2}
          patternRefreshInterval={2}
          patternAlpha={12}
        />
      </div>

      <Sidebar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        isDark={isDark}
        toggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />

      <ShareMenuFab />
      <RouteMetadata />

      <a className="skip-to-content" href="#main-content">
        Skip to content
      </a>
      <div className="app-content flex min-w-0 flex-1 flex-col">
        <main id="main-content" tabIndex={-1} className="app-main flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/guide" element={<Guide />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppShell />
      <Analytics />
    </BrowserRouter>
  );
}
