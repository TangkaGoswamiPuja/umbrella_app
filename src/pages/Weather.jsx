import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";
import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import { getWeather } from "../services/getWeather";
import WeatherCard from "../components/weather/WeatherCard";
import Recommendation from "../components/weather/Recommendation";
import FeelsLike from "../components/weather/FeelsLike";
import Loader from "../components/common/Loader";
import LocationModal from "../components/common/LocationModal";
import { getRecommandations } from "../utils/getRecom";
import { usePlace } from "../hooks/usePlace";
import { usePageScene } from "../scene/useScene";
import { useLanguage } from "../i18n/useLanguage";

const Weather = () => {
  const { t } = useLanguage();
  const place = usePlace();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState(false);
  usePageScene(weather?.icon);

  useEffect(() => {
    if (!place) {
      return;
    }
    const fetchWeather = async () => {
      setLoading(true);
      setError(false);
      try {
        setWeather(await getWeather(place));
      } catch (err) {
        console.log(err);
        setError(true);
      } finally {
        setLoading(false);
        setOpen(false);
      }
    };
    fetchWeather();
  }, [place]);

  // /weather ashol url-e sorasori khulle ar kono shohor save na thakle home-e pathiye dibe
  if (!place) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4">
      <div className="flex flex-wrap items-center justify-between gap-3 py-4">
        <Link className="btn-soft" to="/">
          <ArrowLeft size={16} /> {t("weather.back")}
        </Link>
        <div className="flex items-center gap-2">
          <Link className="btn-soft" to="/guard" state={{ location: place }}>
            <ShieldCheck size={16} /> {t("weather.guard")}
          </Link>
          <button type="button" className="btn-brand" onClick={() => setOpen(true)}>
            <MapPin size={16} /> {t("weather.change")}
          </button>
        </div>
      </div>

      {loading && <Loader />}

      {!loading && error && (
        <div className="glass p-6 text-center">
          <p className="m-0 font-semibold">{t("weather.error")}</p>
        </div>
      )}

      {!loading && !error && weather && (
        <div className="grid gap-5 pb-8 md:grid-cols-2">
          <div className="space-y-4">
            <WeatherCard weather={weather} place={place} />
            <Recommendation recom={getRecommandations(weather)} />
          </div>
          <FeelsLike weather={weather} place={place} />
        </div>
      )}

      {open && <LocationModal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default Weather;
