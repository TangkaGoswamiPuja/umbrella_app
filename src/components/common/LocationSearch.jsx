import { useState } from "react";
import { useNavigate } from "react-router";
import { MapPin, Search } from "lucide-react";
import { getGeolocation } from "../../services/getGeolocation";
import { useLanguage } from "../../i18n/useLanguage";

// Shohor khuje /weather-e pathay (Home ar modal dutoi eta use kore)
const LocationSearch = ({ autoFocus = false }) => {
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const goToPage = (location) => navigate("/weather", { state: { location } });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const value = city.trim();
    if (!value) {
      setError(t("search.empty"));
      return;
    }
    setBusy(true);
    setError("");
    try {
      const location = await getGeolocation(value, lang);
      if (!location) {
        setError(t("search.notFound"));
        return;
      }
      goToPage(location);
    } catch {
      setError(t("search.failed"));
    } finally {
      setBusy(false);
    }
  };

  const handleLocation = () => {
    if (!navigator.geolocation) {
      setError(t("search.denied"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        goToPage({ name: t("search.you"), lat: coords.latitude, lon: coords.longitude }),
      () => setError(t("search.locFail")),
      { timeout: 10000 },
    );
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <label className="flex-1 flex items-center gap-2 rounded-full border border-line bg-surface-solid/70 px-4 focus-within:ring-2 focus-within:ring-brand">
          <Search size={18} className="text-muted shrink-0" />
          <input
            type="text"
            autoFocus={autoFocus}
            placeholder={t("search.placeholder")}
            aria-label={t("search.placeholder")}
            className="w-full bg-transparent py-3 outline-none text-ink placeholder:text-muted"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </label>
        <button type="submit" className="btn-brand" disabled={busy}>
          {busy ? t("search.loading") : t("search.submit")}
        </button>
      </form>

      <div className="flex items-center gap-3 my-3 text-sm text-muted">
        <span className="flex-1 h-px bg-line" />
        {t("search.or")}
        <span className="flex-1 h-px bg-line" />
      </div>

      <button type="button" onClick={handleLocation} className="btn-soft w-full">
        <MapPin size={18} /> {t("search.location")}
      </button>

      {error && (
        <p role="alert" className="mt-3 mb-0 text-sm font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default LocationSearch;
