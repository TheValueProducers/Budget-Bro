"use client";
import { createContext, useState, useContext, ReactNode } from "react";


export const ThemeContext = createContext(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [bgWhite, setBgWhite] = useState(false);
  return (
    <ThemeContext.Provider value={{ bgWhite, setBgWhite }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useThemeContext = () => useContext(ThemeContext);