import { useState } from "react";
import { upsertEntry } from "../utils/riskEngine";
import { KEYS, loadJSON, saveJSON } from "../utils/storage";

// Health diary: entry gula localStorage-e thake, ekdin-e ekta entry.
export function useDiary() {
  const [entries, setEntries] = useState(() => loadJSON(KEYS.diary, []));

  const saveEntry = (entry) => {
    const next = upsertEntry(entries, entry);
    setEntries(next);
    saveJSON(KEYS.diary, next);
  };

  const clearDiary = () => {
    setEntries([]);
    saveJSON(KEYS.diary, []);
  };

  const getMood = (date) => entries.find((e) => e.date === date)?.mood;

  return { entries, saveEntry, clearDiary, getMood };
}
