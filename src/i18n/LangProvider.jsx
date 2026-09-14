import { useCallback, useEffect, useMemo, useState } from "react";
import { LangContext } from "./LangContext";
import { texts, LANGS, DEFAULT_LANG, HTML_LANG } from "./texts";

const STORAGE_KEY = "jy-portfolio-lang";

function readInitialLang() {
  // localStorage puede lanzar en modo privado o con cookies bloqueadas.
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && LANGS.includes(saved)) return saved;
  } catch {
    /* ignorado a propósito */
  }

  const browser = navigator.language?.slice(0, 2).toLowerCase();
  return LANGS.includes(browser) ? browser : DEFAULT_LANG;
}

export default function LangProvider({ children }) {
  const [lang, setLang] = useState(readInitialLang);

  // El bug original: <html lang="en"> fijo mientras el contenido cambiaba.
  // Ahora el atributo sigue al idioma real, que es lo que leen
  // los lectores de pantalla y los rastreadores.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang] ?? lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignorado a propósito */
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "es" ? "en" : "es"));
  }, []);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t: texts[lang] }),
    [lang, toggleLang]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
