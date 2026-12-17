import { PROFESSIONS } from "../../utils/riskEngine";
import { useLanguage } from "../../i18n/useLanguage";

const AdviceCard = ({ profession, tips }) => {
  const { t } = useLanguage();
  const p = PROFESSIONS.find((x) => x.id === profession) || PROFESSIONS[3];
  return (
    <section className="glass rise p-6" style={{ "--d": "0.1s" }}>
      <h2 className="m-0 mb-3 flex items-center gap-2 text-lg font-bold">
        <span>{p.emoji}</span> {t(`advice.${p.id}`)}
      </h2>
      <ul className="m-0 list-none space-y-2.5 p-0">
        {tips.map((key) => (
          <li key={key} className="flex gap-3 text-[15px] leading-relaxed">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
              ✓
            </span>
            <span>{t(key)}</span>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-4 text-xs text-muted">{t("advice.disclaimer")}</p>
    </section>
  );
};

export default AdviceCard;