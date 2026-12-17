import RiskGauge from "./RiskGauge";
import UmbrellaMascot from "../common/UmbrellaMascot";
import { useLanguage } from "../../i18n/useLanguage";

// Jolabodhota (waterlogging) jhuki: kom / majhari / beshi
const FloodRiskCard = ({ risk, data }) => {
  const { t, n } = useLanguage();
  const stats = [
    { label: t("risk.rain"), value: `${n(Math.round(data.rainSum))} mm` },
    { label: t("risk.chance"), value: `${n(data.rainChance)}%` },
    { label: t("risk.gust"), value: `${n(data.windMax)} km/h` },
  ];

  return (
    <section
      className="glass rise border-l-[6px]! border-solid p-6"
      style={{ borderLeftColor: risk.color, background: `${risk.color}18` }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 text-lg font-bold">{t("risk.title")}</h2>
        <span
          className="rounded-full px-4 py-1 text-sm font-bold text-white"
          style={{ background: risk.color }}
        >
          {t(`risk.${risk.level}`)}
        </span>
      </div>

      <div className="my-4 flex items-center justify-around gap-2">
        <div className="flex w-full max-w-60 flex-col items-center text-ink">
          <RiskGauge level={risk.level} />
        </div>
        <div className="float">
          <UmbrellaMascot open={risk.level !== "low"} size={96} />
        </div>
      </div>

      <p className="m-0 mb-1 text-[15px] font-medium">{t(`risk.${risk.level}.note`)}</p>
      <p className="m-0 text-sm text-muted">
        {t("risk.reason", { sum: risk.sum, chance: risk.chance })}
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl bg-surface-solid/60 py-2">
            <div className="text-xs text-muted">{s.label}</div>
            <div className="font-bold">{s.value}</div>
          </div>
        ))}
      </div>

      <p className="m-0 mt-4 text-xs text-muted">{t("risk.disclaimer")}</p>
    </section>
  );
};

export default FloodRiskCard;