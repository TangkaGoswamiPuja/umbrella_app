import { Thermometer } from "lucide-react";
import WeatherLottie from "../common/WeatherLottie";
import { getWeatherTheme } from "../../utils/getTheme";
import { weatherDescription, weatherLabel } from "../../utils/weatherText";
import { useLanguage } from "../../i18n/useLanguage";

// Weather type card: weather-er rongey gradient + Lottie animation
const FeelsLike = ({ weather, place }) => {
  const { t, n } = useLanguage();
  const theme = getWeatherTheme(weather?.icon);

  return (
    <section
      className="rise relative w-full overflow-hidden rounded-3xl px-7 py-8 shadow-2xl ring-1 ring-inset ring-white/40 max-[480px]:px-5 max-[480px]:py-6"
      style={{ background: theme.sky, "--d": "0.12s" }}
    >
      <span
        className="pointer-events-none absolute left-1/2 top-[42%] h-90 w-90 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: theme.accent, opacity: 0.24 }}
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-white opacity-40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center text-center">
        <span
          className="inline-flex items-center gap-2 self-start rounded-2xl px-3 py-1 text-sm font-semibold"
          style={{ background: theme.chip, color: theme.ink }}
        >
          <span className="h-1.75 w-1.75 animate-pulse rounded-full bg-current" />
          {t("weather.live", { place: place?.name })}
        </span>

        <WeatherLottie
          kind="weather"
          name={weather?.icon}
          className="float my-1 h-67.5 w-67.5 max-[480px]:h-47.5 max-[480px]:w-47.5"
        />

        <h3 className="m-0 text-[32px] font-bold leading-tight max-[480px]:text-[25px]" style={{ color: theme.ink }}>
          {weatherLabel(weather, t)}
        </h3>
        <p className="m-0 mb-5 mt-1 text-[15px]" style={{ color: theme.inkSoft }}>
          {weatherDescription(weather, t)}
        </p>

        <span
          className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold"
          style={{ background: theme.chip, color: theme.ink }}
        >
          <Thermometer size={15} strokeWidth={2.5} />
          {t("weather.feels")} {n(weather?.feelsLike)}°C
        </span>
      </div>
    </section>
  );
};

export default FeelsLike;
