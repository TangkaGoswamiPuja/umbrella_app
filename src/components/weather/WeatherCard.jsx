import { Droplet, MapPin, Thermometer, Wind } from "lucide-react";
import Stat from "./Stat";
import { getWeatherTheme } from "../../utils/getTheme";
import { weatherDescription, weatherLabel } from "../../utils/weatherText";
import { useLanguage } from "../../i18n/useLanguage";
import { useMode } from "../../theme/useMode";

const WeatherCard = ({ weather, place }) => {
  const { t, n } = useLanguage();
  const { mode } = useMode();
  const theme = getWeatherTheme(weather?.icon);
  // light-e gaadho rong, dark-e ujjol rong: dui mode-ei jate porishkar dekha jay
  const tempColor = mode === "dark" ? theme.accent : theme.strong;

  const stats = [
    { icon: Thermometer, label: t("weather.feels"), value: `${n(weather?.feelsLike)}°C` },
    { icon: Droplet, label: t("weather.humidity"), value: `${n(weather?.humidity)}%` },
    { icon: Wind, label: t("weather.wind"), value: `${n(weather?.windSpeed)} km/h` },
  ];

  return (
    <section className="glass rise relative overflow-hidden p-7 max-[480px]:p-5">
      <span
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl"
        style={{ background: theme.accent, opacity: 0.22 }}
        aria-hidden="true"
      />

      <div className="relative">
        <span className="inline-block rounded-full bg-(--chip) px-3 py-1 text-xs font-bold text-brand">
          {t("weather.today")}
        </span>

        <h2 className="m-0 mt-4 flex items-center gap-2 text-3xl font-bold max-[480px]:text-2xl">
          <MapPin size={22} strokeWidth={2.5} className="shrink-0 text-brand" />
          {place.name}
        </h2>

        <div className="mb-7 mt-6 flex items-end gap-5 max-[380px]:flex-col max-[380px]:items-start max-[380px]:gap-2">
          <span
            className="text-[96px] font-extrabold leading-[0.82] max-[480px]:text-[76px]"
            style={{ color: tempColor }}
          >
            {n(weather?.temperature)}
            <span className="align-top text-[48px] max-[480px]:text-[38px]">°</span>
          </span>
          <div className="pb-2">
            <span className="block text-xl font-bold">{weatherLabel(weather, t)}</span>
            <span className="block text-sm text-muted">{weatherDescription(weather, t)}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 max-[560px]:grid-cols-1">
          {stats.map((s) => (
            <Stat key={s.label} s={s} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeatherCard;
