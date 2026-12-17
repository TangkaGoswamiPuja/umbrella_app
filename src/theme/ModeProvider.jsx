import { useEffect, useMemo, useState } from "react";
import { ModeContext } from "./modeContext";
import { loadJSON, saveJSON } from "../utils/storage";

// Light / dark mode: user choice thakle seta, na hole device-er preference.
const initialMode = () => {
  const saved = loadJSON("umbrella:mode", null);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const ModeProvider = ({ children }) => {
  const [mode, setMode] = useState(initialMode);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    saveJSON("umbrella:mode", mode);
  }, [mode]);

  const value = useMemo(
    () => ({ mode, toggleMode: () => setMode((m) => (m === "dark" ? "light" : "dark")) }),
    [mode],
  );

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
};
