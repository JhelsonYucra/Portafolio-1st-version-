import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export default function App() {
  const [lang, setLang] = useState("es"); // "es" o "en"

  const toggleLang = () => {
    setLang((prev) => (prev === "es" ? "en" : "es"));
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <span className="logo">JY</span>
          <span className="brand">Jhelson Yucra</span>
        </div>

        <div className="navbar-right">
          <Link to="/">{lang === "es" ? "Inicio" : "Home"}</Link>
          <Link to="/projects">{lang === "es" ? "Proyectos" : "Projects"}</Link>
          <Link to="/contact">{lang === "es" ? "Contacto" : "Contact"}</Link>

          <button className="lang-toggle" onClick={toggleLang}>
            {lang === "es" ? "EN" : "ES"}
          </button>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/projects" element={<Projects lang={lang} />} />
          <Route path="/contact" element={<Contact lang={lang} />} />
        </Routes>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} · Jhelson Yucra · Java Backend Trainee
      </footer>
    </>
  );
}
