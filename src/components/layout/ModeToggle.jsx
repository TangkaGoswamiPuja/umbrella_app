import { Moon, Sun } from "lucide-react";
import { useMode } from "../../theme/useMode";
import { useLanguage } from "../../i18n/useLanguage";

const ModeToggle = () => {
  const { mode, toggleMode } = useMode();
  const { t } = useLanguage();
  const label = mode === "dark" ? t("toggle.light") : t("toggle.dark");
  return (
    <button
      type="button"
      onClick={toggleMode}
      aria-label={label}
      title={label}
      className="w-9 h-9 flex items-center justify-center rounded-full border border-line bg-(--chip) text-ink cursor-pointer transition-transform hover:scale-110"
    >
      {mode === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};

export default ModeToggle;
