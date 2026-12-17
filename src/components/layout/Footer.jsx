import { Link } from "react-router";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";

const GITHUB = "https://github.com/TangkaGoswamiPuja/umbrella_app";
const LIVE = "https://umbrella-app-rho.vercel.app";

const GithubIcon = () => (
  <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const Footer = () => {
  const { t, n } = useLanguage();
  const year = new Date().getFullYear();
  const heading = "text-sm font-bold uppercase tracking-wider mb-3";
  const link = "text-muted hover:text-brand transition-colors";

  return (
    <footer className="mt-16">
      <div className="glass rounded-none! border-x-0 border-b-0">
        <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-xl font-extrabold">
              <span className="float inline-block text-2xl">☂️</span>
              <span className="text-gradient">{t("brand.name")}</span>
            </div>
            <p className="text-muted text-sm mt-3 mb-4">{t("footer.tag")}</p>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-soft"
              aria-label={t("footer.github")}
            >
              <GithubIcon /> GitHub
            </a>
          </div>

          <div>
            <h3 className={heading}>{t("footer.explore")}</h3>
            <ul className="space-y-2 text-sm list-none p-0 m-0">
              <li><Link className={link} to="/">{t("nav.home")}</Link></li>
              <li><Link className={link} to="/weather">{t("nav.weather")}</Link></li>
              <li><Link className={link} to="/guard">{t("nav.guard")}</Link></li>
              <li><Link className={link} to="/aboutus">{t("nav.about")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={heading}>{t("footer.features")}</h3>
            <ul className="space-y-2 text-sm text-muted list-none p-0 m-0">
              <li>🌤️ {t("footer.f1")}</li>
              <li>💡 {t("footer.f2")}</li>
              <li>🌾 {t("footer.f3")}</li>
              <li>📓 {t("footer.f4")}</li>
            </ul>
          </div>

          <div>
            <h3 className={heading}>{t("footer.info")}</h3>
            <ul className="space-y-2 text-sm text-muted list-none p-0 m-0">
              <li>
                <a className={link} href="https://open-meteo.com" target="_blank" rel="noopener noreferrer">
                  {t("footer.data")}
                </a>
              </li>
              <li>{t("footer.est")}</li>
              <li>{t("footer.privacy")}</li>
              <li>
                <a className={link} href={LIVE} target="_blank" rel="noopener noreferrer">
                  umbrella-app-rho.vercel.app
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
            <span>{t("footer.rights", { year: n(year) })}</span>
            <button
              type="button"
              className="btn-soft py-1.5! text-sm"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <ArrowUp size={16} /> {t("footer.top")}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
