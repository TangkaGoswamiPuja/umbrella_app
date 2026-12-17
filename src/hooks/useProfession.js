import { useState } from "react";
import { KEYS, loadJSON, saveJSON } from "../utils/storage";

export function useProfession() {
  const [profession, setProfession] = useState(() => loadJSON(KEYS.profession, "general"));

  const changeProfession = (id) => {
    setProfession(id);
    saveJSON(KEYS.profession, id);
  };

  return [profession, changeProfession];
}
