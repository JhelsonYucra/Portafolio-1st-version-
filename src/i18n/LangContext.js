import { createContext, useContext } from "react";

// Sin componentes en este archivo: así react-refresh no se queja
// de exportar un hook junto a un componente.
export const LangContext = createContext(null);

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang debe usarse dentro de <LangProvider>");
  }
  return ctx;
}
