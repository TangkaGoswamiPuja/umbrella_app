// localStorage safe wrapper: private mode ba full storage hole app crash korbe na.
export const KEYS = {
  profession: "umbrella:profession",
  diary: "umbrella:diary",
  place: "umbrella:lastPlace",
};

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage na thakle chup-chap skip
  }
}
