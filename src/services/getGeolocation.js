// Shohorer naam theke latitude/longitude ane (Open-Meteo geocoding, key lagbe na).
// Shohor na pele null dey; network-e shomoshya hole error throw kore.
export const getGeolocation = async (city, lang = "en") => {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city,
  )}&count=1&language=${lang}&format=json`;
  const result = await fetch(url);
  if (!result.ok) {
    throw new Error("Geocoding request failed!");
  }
  const data = await result.json();
  const place = data.results?.[0];
  if (!place) return null;

  return {
    name: place.name,
    lat: place.latitude,
    lon: place.longitude,
  };
};
