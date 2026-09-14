import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function NotFound() {
  const { t } = useLang();

  return (
    <section className="section not-found">
      <p className="not-found-code">404</p>
      <h1 className="section-title section-title-lg">{t.notFound.title}</h1>
      <p className="section-description">{t.notFound.desc}</p>
      <Link to="/" className="btn btn-primary">
        {t.notFound.back}
      </Link>
    </section>
  );
}
