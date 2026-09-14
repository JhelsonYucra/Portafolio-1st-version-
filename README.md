# Portafolio — Jhelson Yucra

Portafolio técnico personal. Sitio estático en React + Vite, bilingüe (ES/EN), con
enrutado del lado del cliente.

**Demo:** https://jhelson-portfolio.vercel.app

## Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 |
| Enrutado | React Router 7 |
| Build | Vite 7 |
| Estilos | CSS puro con custom properties |
| Lint | ESLint 9 (flat config) |

Sin librería de componentes ni framework CSS: el sistema visual completo son
tokens en `src/index.css`.

## Estructura

```
src/
├─ i18n/
│  ├─ texts.js         ← textos ES/EN, stack y datos de proyectos
│  ├─ LangContext.js   ← contexto + hook useLang
│  └─ LangProvider.jsx ← estado del idioma, persistencia y sync de <html lang>
├─ components/
│  └─ ProjectCard.jsx
├─ pages/
│  ├─ Home.jsx
│  ├─ Projects.jsx
│  ├─ Contact.jsx
│  └─ NotFound.jsx
├─ App.jsx             ← navbar, rutas, footer
├─ main.jsx
└─ index.css
```

### Contenido

Todo el texto visible y los proyectos viven en `src/i18n/texts.js`. Para añadir un
proyecto basta con agregar un objeto al array `projects`; no hay que tocar ningún
componente.

```js
{
  id: "mi-proyecto",
  featured: false,
  title: { es: "...", en: "..." },
  badge: null,
  stack: ["Java", "Spring Boot"],
  bullets: { es: ["..."], en: ["..."] },
  github: "https://github.com/...",
  demo: null,
}
```

### Idioma

`LangProvider` resuelve el idioma inicial en este orden: `localStorage` →
idioma del navegador → `es`. En cada cambio actualiza el atributo `lang` de
`<html>`, que es lo que leen los lectores de pantalla y los rastreadores.

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run preview  # servir el build localmente
npm run lint     # ESLint
```

## Despliegue

El sitio usa `BrowserRouter`, así que el hosting debe reescribir todas las rutas a
`index.html`. Sin eso, entrar directo a `/projects` o recargar ahí devuelve 404.

- **Vercel** — `vercel.json` en la raíz (incluido)
- **Netlify** — `public/_redirects` (incluido)
- **GitHub Pages** — no soporta rewrites; requiere `HashRouter` o una copia de
  `index.html` como `404.html`

## Pendiente

- [ ] Generar `public/og.png` (1200×630) para la preview al compartir el enlace
- [ ] Reemplazar la URL canónica en `index.html` si cambia el dominio
