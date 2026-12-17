// Daily Guard-er shob hishab ekhane: flood risk -> profession advice -> diary insight.
// Shob function pure (kono text nai, shudhu key ar number). Text-ta UI-te t(key) diye ashe,
// tai English / Bangla dui bhashatei kaj kore.

// ---- 1. Waterlogging (jolabodhota) risk ----
// NOTICE: ei shimagulo amader nijeder dhore neoa (government warning na).
export const RAIN_LIMITS = {
  mediumSum: 15, // mm/din
  highSum: 50, // mm/din
  mediumChance: 60, // % (kom brishti thakleo chance beshi hole medium)
  highChance: 70,
};

export const RISK_COLORS = { low: "#16a34a", medium: "#f59e0b", high: "#dc2626" };

export function getFloodRisk({ rainSum = 0, rainChance = 0 } = {}) {
  const L = RAIN_LIMITS;
  let level = "low";
  if (rainSum >= L.highSum || (rainSum >= 30 && rainChance >= L.highChance)) {
    level = "high";
  } else if (
    rainSum >= L.mediumSum ||
    (rainSum >= 8 && rainChance >= L.mediumChance)
  ) {
    level = "medium";
  }
  return {
    level,
    color: RISK_COLORS[level],
    sum: Math.round(rainSum),
    chance: Math.round(rainChance),
  };
}

// ---- 2. Profession advice ----
export const PROFESSIONS = [
  { id: "farmer", emoji: "🌾" },
  { id: "student", emoji: "🎒" },
  { id: "rider", emoji: "🛵" },
  { id: "general", emoji: "🙂" },
];

// ctx = { level, tempMax, humidity, windMax } -> translation key-er list
export function getAdvice(profession, ctx) {
  const { level, tempMax = 0, humidity = 0, windMax = 0 } = ctx;
  const tips = [];

  if (profession === "farmer") {
    if (level === "high") {
      tips.push("adv.farmer.high1", "adv.farmer.high2", "adv.farmer.high3");
    } else if (level === "medium") {
      tips.push("adv.farmer.med1", "adv.farmer.med2");
    } else if (windMax > 15) {
      tips.push("adv.farmer.wind");
    } else if (humidity < 65) {
      tips.push("adv.farmer.dry");
    } else {
      tips.push("adv.farmer.humid");
    }
    if (tempMax >= 35) tips.push("adv.farmer.hot");
  } else if (profession === "student") {
    if (level === "high") tips.push("adv.student.high1", "adv.student.high2");
    else if (level === "medium") tips.push("adv.student.med");
    else tips.push("adv.student.low");
    if (tempMax >= 35) tips.push("adv.student.hot");
  } else if (profession === "rider") {
    if (level === "high") tips.push("adv.rider.high1", "adv.rider.high2");
    else if (level === "medium") tips.push("adv.rider.med");
    else tips.push("adv.rider.low");
    if (windMax > 30) tips.push("adv.rider.wind");
    if (tempMax >= 35) tips.push("adv.rider.hot");
  } else {
    if (level === "high") tips.push("adv.general.high");
    else if (level === "medium") tips.push("adv.general.med");
    else tips.push("adv.general.low");
    if (tempMax >= 35) tips.push("adv.general.hot");
  }

  return tips;
}

// ---- 3. Health diary ----
export const MOODS = [
  { value: 3, emoji: "😊", color: "#16a34a" },
  { value: 2, emoji: "😐", color: "#f59e0b" },
  { value: 1, emoji: "😣", color: "#dc2626" },
];

const MAX_ENTRIES = 60;

// Ekdin-e ekta entry: same date hole replace hobe.
export function upsertEntry(entries, entry) {
  const rest = entries.filter((e) => e.date !== entry.date);
  return [...rest, entry].sort((a, b) => a.date.localeCompare(b.date)).slice(-MAX_ENTRIES);
}

const avg = (list, key) => list.reduce((s, e) => s + e[key], 0) / list.length;

// Kom data-te pattern dekhabe na. Eta shudhu personal note.
// ফল: { status, key, params } ba pattern hole { status, parts: [{metric, dir, amount}] }
export function getDiaryInsight(entries) {
  if (entries.length < 5) {
    return { status: "need-more", key: "diary.need5", params: { count: entries.length } };
  }
  const bad = entries.filter((e) => e.mood === 1);
  const good = entries.filter((e) => e.mood === 3);
  if (bad.length < 2 || good.length < 2) {
    return { status: "need-more", key: "diary.needMix" };
  }

  const humDiff = avg(bad, "humidity") - avg(good, "humidity");
  const tempDiff = avg(bad, "temp") - avg(good, "temp");
  const parts = [];
  if (Math.abs(humDiff) >= 8) {
    parts.push({
      metric: "humidity",
      dir: humDiff > 0 ? "higher" : "lower",
      amount: Math.abs(Math.round(humDiff)),
    });
  }
  if (Math.abs(tempDiff) >= 2) {
    parts.push({
      metric: "temp",
      dir: tempDiff > 0 ? "higher" : "lower",
      amount: Math.abs(Math.round(tempDiff)),
    });
  }
  if (parts.length === 0) {
    return { status: "none", key: "diary.noLink" };
  }
  return { status: "pattern", key: "diary.pattern", parts };
}
