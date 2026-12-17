const Rain = ["rain", "drizzle", "freezing_rain", "showers", "thunderstorm"];

// Shudhu type return kore; label ar text UI-te t("rec.<type>.label") diye ashe.
export function getRecommandations(weather) {
  if (!weather) return null;

  // 1. Je weather-er jonno prostuti lagbe
  if (weather.condition === "snow") return { type: "snow" };
  if (Rain.includes(weather.condition)) return { type: "rain" };
  if (weather.condition === "fog") return { type: "fog" };

  // 2. Temperature (°C) onujayi shotorkota
  if (weather.temperature >= 32) return { type: "hot" };
  if (weather.temperature <= 15) return { type: "cold" };
  if (weather.temperature >= 28) return { type: "warm" };

  // 3. Temperature thik thakle akasher obostha
  if (weather.condition === "clear") return { type: "sunny" };
  if (weather.condition === "partly_cloudy" || weather.condition === "cloudy") {
    return { type: "cloudy" };
  }

  // 4. Special kichu nai
  return { type: "pleasant" };
}
