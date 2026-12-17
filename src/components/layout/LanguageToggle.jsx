import { useLanguage } from "../../i18n/useLanguage";

// EN | বাং: ekta click-e bhasha bodle jay
const LanguageToggle = () => {
  const { lang, t, toggleLang } = useLanguage();
  const base = "px-2.5 py-1 rounded-full text-xs font-bold transition-colors";
  const on = "bg-brand text-white";
  const off = "text-muted";
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t("toggle.lang")}
      title={t("toggle.lang")}
      className="flex items-center gap-0.5 rounded-full border border-line bg-(--chip) p-1 cursor-pointer"
    >
      <span className={`${base} ${lang === "en" ? on : off}`}>EN</span>
      <span className={`${base} ${lang === "bn" ? on : off}`}>বাং</span>
    </button>
  );
};

export default LanguageToggle;
