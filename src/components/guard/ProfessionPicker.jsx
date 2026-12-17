import { PROFESSIONS } from "../../utils/riskEngine";
import { useLanguage } from "../../i18n/useLanguage";

const ProfessionPicker = ({ value, onChange }) => {
  const { t } = useLanguage();
  return (
    <section className="glass rise p-5">
      <h2 className="m-0 mb-3 text-lg font-bold">{t("prof.title")}</h2>
      <div className="flex flex-wrap gap-2">
        {PROFESSIONS.map((p) => {
          const active = p.id === value;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              aria-pressed={active}
              className={`cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all ${
                active
                  ? "pop border-transparent bg-linear-to-r from-blue-500 to-violet-500 text-white shadow-lg"
                  : "border-line bg-(--chip) hover:border-brand"
              }`}
            >
              <span className="mr-1">{p.emoji}</span>
              {t(`prof.${p.id}`)}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default ProfessionPicker;
