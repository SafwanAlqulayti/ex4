import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");
  const isAr = lang === "ar";

  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));

  const t = (enText, arText) => (isAr ? arText : enText);

  return (
    <LanguageContext.Provider value={{ lang, isAr, toggleLang, t }}>
      <div dir={isAr ? "rtl" : "ltr"} className={isAr ? "rtl" : "ltr"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
