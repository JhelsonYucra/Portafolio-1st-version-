import { useEffect } from "react";
import { Routes, Route, NavLink, useLocation } from "react-router-dom";
import { useLang } from "./i18n/LangContext";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export default function App() {
  const { lang, toggleLang, t } = useLang();

  return (
    <>
      <a className="skip-link" href="#main">
        {t.nav.skipToContent}
      </a>

      <ScrollToTop />

      <header className="navbar">
        <div className="navbar-inner">
          <NavLink to="/" className="navbar-brand" aria-label="Jhelson Yucra">
            <span className="logo" aria-hidden="true">
              JY
            </span>
            <span className="brand">Jhelson Yucra</span>
          </NavLink>

          <nav className="navbar-nav" aria-label={t.nav.home}>
            <NavLink to="/" end className="nav-link">
              {t.nav.home}
            </NavLink>
            <NavLink to="/projects" className="nav-link">
              {t.nav.projects}
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              {t.nav.contact}
            </NavLink>

            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={t.nav.toggleLabel}
              title={t.nav.toggleLabel}
            >
              <span className={lang === "es" ? "is-active" : ""}>ES</span>
              <span aria-hidden="true" className="lang-sep" />
              <span className={lang === "en" ? "is-active" : ""}>EN</span>
            </button>
          </nav>
        </div>
      </header>

      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} · Jhelson Yucra · {t.footer.role}
        </span>
        <span className="footer-meta">{t.footer.builtWith}</span>
      </footer>
    </>
  );
}
