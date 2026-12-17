import { useState } from "react";
import { MOODS, getDiaryInsight } from "../../utils/riskEngine";
import { useLanguage } from "../../i18n/useLanguage";

const HealthDiary = ({ entries, todayMood, onSave, onClear }) => {
  const { t, n } = useLanguage();
  const [confirmClear, setConfirmClear] = useState(false);
  const insight = getDiaryInsight(entries);
  const recent = entries.slice(-7);

  const insightText =
    insight.status === "pattern"
      ? t(insight.key, {
          parts: insight.parts
            .map((p) => t(`diary.p.${p.metric}.${p.dir}`, { amount: p.amount }))
            .join(t("diary.and")),
        })
      : t(insight.key, insight.params);

  return (
    <section className="glass rise p-6" style={{ "--d": "0.15s" }}>
      <h2 className="m-0 mb-1 text-lg font-bold">{t("diary.title")}</h2>
      <p className="m-0 mb-4 text-sm text-muted">{t("diary.q")}</p>

      <div className="grid grid-cols-3 gap-2">
        {MOODS.map((m) => {
          const active = todayMood === m.value;
          return (
            <button
              key={m.value}
              type="button"
              onClick={() => onSave(m.value)}
              aria-pressed={active}
              className={`cursor-pointer rounded-2xl border-2 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                active ? "pop text-white" : "border-line bg-(--chip) hover:border-brand"
              }`}
              style={active ? { background: m.color, borderColor: m.color } : undefined}
            >
              <div className="text-3xl">{m.emoji}</div>
              {t(`mood.${m.value}`)}
            </button>
          );
        })}
      </div>

      {recent.length > 0 && (
        <div className="mt-6">
          <h3 className="m-0 mb-2 text-sm font-bold">{t("diary.last", { n: recent.length })}</h3>
          <div className="flex h-28 items-end gap-2">
            {recent.map((e) => {
              const m = MOODS.find((x) => x.value === e.mood);
              return (
                <div
                  key={e.date}
                  className="flex h-full flex-1 flex-col items-center justify-end"
                  title={t("diary.tip", {
                    date: n(e.date.slice(5)),
                    mood: t(`mood.${e.mood}`),
                    temp: e.temp,
                    hum: e.humidity,
                  })}
                >
                  <span className="mb-1 text-sm">{m.emoji}</span>
                  <div
                    className="bar-grow w-full rounded-t-lg"
                    style={{ height: `${e.mood * 28}%`, background: m.color }}
                  />
                  <span className="mt-1 text-[10px] text-muted">{n(e.date.slice(5))}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-5 rounded-xl border border-line bg-(--chip) p-4 text-sm">{insightText}</div>

      <p className="m-0 mt-3 text-xs text-muted">{t("diary.note")}</p>

      {entries.length > 0 && (
        <div className="mt-3">
          {confirmClear ? (
            <span className="text-sm">
              {t("diary.confirm")}{" "}
              <button
                type="button"
                className="mr-2 cursor-pointer font-bold text-red-500"
                onClick={() => {
                  onClear();
                  setConfirmClear(false);
                }}
              >
                {t("diary.yes")}
              </button>
              <button
                type="button"
                className="cursor-pointer font-bold"
                onClick={() => setConfirmClear(false)}
              >
                {t("diary.cancel")}
              </button>
            </span>
          ) : (
            <button
              type="button"
              className="cursor-pointer text-xs text-muted underline"
              onClick={() => setConfirmClear(true)}
            >
              {t("diary.clear")}
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default HealthDiary;