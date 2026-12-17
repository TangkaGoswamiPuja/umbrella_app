import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";
import LanguageToggle from "./LanguageToggle";
import ModeToggle from "./ModeToggle";

const NAV = [
  { to: "/", key: "nav.home", end: true },
  { to: "/weather", key: "nav.weather" },
  { to: "/guard", key: "nav.guard" },
  { to: "/aboutus", key: "nav.about" },
];

const linkClass = ({ isActive }) =>
  `px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
    isActive ? "bg-brand text-white" : "text-ink hover:bg-(--chip)"
  }`;

const Header = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ticker = [1, 2, 3, 4].map((i) => t(`ticker.${i}`));

  return (
    <header className="sticky top-0 z-40">
      <div className="glass rounded-none! border-x-0 border-t-0">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold">
            <span className="float inline-block text-2xl">☂️</span>
            <span className="text-gradient">{t("brand.name")}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
                {t(item.key)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ModeToggle />
            <button
              type="button"
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-full border border-line bg-(--chip) cursor-pointer"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? t("nav.close") : t("nav.menu")}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="md:hidden flex flex-col gap-1 px-4 pb-3" aria-label="Mobile">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </NavLink>
            ))}
          </nav>
        )}

        {/* chalte thaka ghoshona-poti */}
        <div className="overflow-hidden border-t border-line bg-(--chip) py-1.5 text-sm text-muted">
          <div className="marquee">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
                {ticker.map((text) => (
                  <span key={text} className="px-8 whitespace-nowrap">
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
