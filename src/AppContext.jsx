import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem("gita-language") || "english"
  );
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("gita-theme") === "dark"
  );

  useEffect(() => {
    localStorage.setItem("gita-language", language);
  }, [language]);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", darkMode);
    localStorage.setItem("gita-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <AppContext.Provider value={{ language, setLanguage, darkMode, toggleDarkMode }}>
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}
