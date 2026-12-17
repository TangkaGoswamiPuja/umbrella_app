import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { KEYS, loadJSON, saveJSON } from "../utils/storage";

// Route state-e place thakle seta (shohor bodlale-o update hoy),
// na hole last save kora place (sorasori URL khulle).
export function usePlace() {
  const routeState = useLocation().state;
  const [saved] = useState(() => loadJSON(KEYS.place, null));
  const place = routeState?.location || saved;

  useEffect(() => {
    if (place) saveJSON(KEYS.place, place);
  }, [place]);

  return place;
}
