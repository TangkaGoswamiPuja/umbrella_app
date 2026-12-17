import WeatherLottie from "../common/WeatherLottie";
import { useLanguage } from "../../i18n/useLanguage";

const REC_COLORS = {
  hot: "#f97316",
  warm: "#fb923c",
  cold: "#38bdf8",
  sunny: "#f59e0b",
  rain: "#3b82f6",
  snow: "#818cf8",
  fog: "#94a3b8",
  cloudy: "#64748b",
  pleasant: "#22c55e",
};

const Recommendation = ({ recom }) => {
  const { t } = useLanguage();
  if (!recom) return null;
  const color = REC_COLORS[recom.type] || REC_COLORS.pleasant;

  return (
    <section
      className="glass rise flex w-full items-start gap-4 border-l-[5px]! border-solid p-6 transition-transform duration-200 hover:-translate-y-1 max-[480px]:p-5"
      style={{ borderLeftColor: color, background: `${color}22`, "--d": "0.2s" }}
    >
      <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-white/90 shadow-sm ring-1 ring-white">
        <WeatherLottie kind="advice" name={recom.type} className="h-11.5 w-11.5" />
      </span>
      <div>
        <div className="mb-2 flex items-center gap-3 max-[480px]:flex-wrap">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
            style={{ background: color }}
          >
            {t(`rec.${recom.type}.label`)}
          </span>
          <h3 className="m-0 text-xs font-bold uppercase tracking-wide text-muted">
            {t("rec.title")}
          </h3>
        </div>
        <p className="m-0 text-[17px] font-semibold leading-relaxed">{t(`rec.${recom.type}.text`)}</p>
      </div>
    </section>
  );
};

export default Recommendation;
