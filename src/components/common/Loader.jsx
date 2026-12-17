import WeatherLottie from "./WeatherLottie";
import { useLanguage } from "../../i18n/useLanguage";

const Loader = () => {
  const { t } = useLanguage();
  return (
    <div className="flex justify-center py-10">
      <div className="glass pop p-8 text-center" role="status">
        <WeatherLottie kind="weather" name="cloudy" className="w-[110px] h-[110px] mx-auto" />
        <p className="mt-2 mb-0 text-base font-semibold text-muted">{t("loader.text")}</p>
      </div>
    </div>
  );
};

export default Loader;
