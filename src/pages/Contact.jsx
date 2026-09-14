import { useState } from "react";
import { useLang } from "../i18n/LangContext";
import { social } from "../i18n/texts";

export default function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // El portapapeles puede no estar disponible (http, permisos).
      // El mailto: de al lado sigue funcionando, así que no hay que
      // mostrar ningún error al visitante.
    }
  };

  return (
    <section className="section">
      <header className="section-head">
        <h1 className="section-title section-title-lg">{t.contact.title}</h1>
        <p className="section-description">{t.contact.desc}</p>
      </header>

      <ul className="contact-list">
        <li className="contact-row">
          <span className="contact-label">{t.contact.email}</span>
          <span className="contact-value">
            <a href={`mailto:${social.email}`}>{social.email}</a>
            <button
              type="button"
              className="copy-btn"
              onClick={copyEmail}
              aria-live="polite"
            >
              {copied ? t.contact.copied : t.contact.copy}
            </button>
          </span>
        </li>

        <li className="contact-row">
          <span className="contact-label">{t.contact.linkedin}</span>
          <span className="contact-value">
            <a href={social.linkedin} target="_blank" rel="noreferrer noopener">
              {social.linkedinHandle}
            </a>
          </span>
        </li>

        <li className="contact-row">
          <span className="contact-label">{t.contact.github}</span>
          <span className="contact-value">
            <a href={social.github} target="_blank" rel="noreferrer noopener">
              {social.githubHandle}
            </a>
          </span>
        </li>

        <li className="contact-row">
          <span className="contact-label">{t.contact.location}</span>
          <span className="contact-value">{t.contact.locationValue}</span>
        </li>
      </ul>
    </section>
  );
}
