import { useCallback, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./languageContext";
import { translations } from "./translations";
import { loadJSON, saveJSON } from "../utils/storage";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    const saved = loadJSON("umbrella:lang", "en");
    return saved === "bn" ? "bn" : "en";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    saveJSON("umbrella:lang", lang);
  }, [lang]);

  // Bangla hole sonkhya-gulo Bangla digit-e dekhabe
  const n = useCallback(
    (value) => {
      const s = String(value);
      return lang === "bn" ? s.replace(/\d/g, (d) => BN_DIGITS[d]) : s;
    },
    [lang],
  );

  const t = useCallback(
    (key, params) => {
      let text = translations[lang][key] ?? translations.en[key] ?? key;
      if (params) {
        for (const [name, value] of Object.entries(params)) {
          const shown = typeof value === "number" ? n(value) : value;
          text = text.replaceAll(`{${name}}`, shown);
        }
      }
      return text;
    },
    [lang, n],
  );

  const value = useMemo(
    () => ({ lang, t, n, toggleLang: () => setLang((l) => (l === "en" ? "bn" : "en")) }),
    [lang, t, n],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};
