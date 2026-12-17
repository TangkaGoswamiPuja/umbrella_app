import { Navigate } from "react-router";
import Loader from "../components/common/Loader";
import GuardHeader from "../components/guard/GuardHeader";
import ProfessionPicker from "../components/guard/ProfessionPicker";
import FloodRiskCard from "../components/guard/FloodRiskCard";
import AdviceCard from "../components/guard/AdviceCard";
import HealthDiary from "../components/guard/HealthDiary";
import { usePlace } from "../hooks/usePlace";
import { useDailyGuard } from "../hooks/useDailyGuard";
import { useProfession } from "../hooks/useProfession";
import { useDiary } from "../hooks/useDiary";
import { usePageScene } from "../scene/useScene";
import { useLanguage } from "../i18n/useLanguage";
import { getAdvice } from "../utils/riskEngine";

const SCENE_BY_RISK = { high: "rain", medium: "cloudy" };

// Daily Guard: ekta risk engine -> profession advice -> health diary
const Guard = () => {
  const { t } = useLanguage();
  const place = usePlace();
  const { data, risk, loading, error } = useDailyGuard(place);
  const [profession, changeProfession] = useProfession();
  const { entries, saveEntry, clearDiary, getMood } = useDiary();
  usePageScene(SCENE_BY_RISK[risk?.level]);

  if (!place) {
    return <Navigate to="/" replace />;
  }

  const saveMood = (mood) =>
    saveEntry({
      date: data.date,
      mood,
      temp: data.temp,
      humidity: data.humidity,
      risk: risk.level,
    });

  return (
    <div className="mx-auto w-full max-w-6xl px-4">
      <GuardHeader place={place} />

      {loading && <Loader />}

      {!loading && error && (
        <div className="glass p-6 text-center">
          <p className="m-0 font-semibold">{t("guard.error")}</p>
        </div>
      )}

      {!loading && data && (
        <div className="space-y-4 pb-8">
          <ProfessionPicker value={profession} onChange={changeProfession} />
          <div className="grid items-start gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <FloodRiskCard risk={risk} data={data} />
              <AdviceCard
                profession={profession}
                tips={getAdvice(profession, { ...data, level: risk.level })}
              />
            </div>
            <HealthDiary
              entries={entries}
              todayMood={getMood(data.date)}
              onSave={saveMood}
              onClear={clearDiary}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Guard;
