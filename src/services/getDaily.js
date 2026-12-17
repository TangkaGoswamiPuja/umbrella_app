// Daily Guard-er jonno ajker daily + current data (Open-Meteo, API key lagbe na).
export const getDailyGuard = async (place) => {
  const { lat, lon } = place;
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m` +
    `&daily=precipitation_sum,precipitation_probability_max,temperature_2m_max,wind_gusts_10m_max` +
    `&timezone=auto&forecast_days=1`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Could not load today's data");
  }
  const data = await res.json();
  if (!data.daily || !data.current) {
    throw new Error("Weather data is not available");
  }

  return {
    // date ta oi shohorer local date, diary-te key hishebe lagbe
    date: data.daily.time[0],
    rainSum: data.daily.precipitation_sum[0] ?? 0,
    rainChance: data.daily.precipitation_probability_max[0] ?? 0,
    tempMax: Math.round(data.daily.temperature_2m_max[0]),
    windMax: Math.round(data.daily.wind_gusts_10m_max[0] ?? 0),
    temp: Math.round(data.current.temperature_2m),
    humidity: data.current.relative_humidity_2m,
    wind: Math.round(data.current.wind_speed_10m),
  };
};
