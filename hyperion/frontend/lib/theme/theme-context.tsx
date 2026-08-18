"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type ThemeName = "light" | "dark" | "windows-default" | "red" | "blue";
export type Density = "compact" | "comfortable";

export const THEME_META: Record<ThemeName, { label: string; swatch: string; dark: boolean }> = {
  light: { label: "Windows 11 Light", swatch: "#0078d4", dark: false },
  dark: { label: "Windows 11 Dark", swatch: "#60cdff", dark: true },
  "windows-default": { label: "Windows Default", swatch: "#0067c0", dark: false },
  red: { label: "Crimson", swatch: "#ff5f5f", dark: true },
  blue: { label: "Deep Blue", swatch: "#3aa0ff", dark: true }
};

interface ThemeContextValue {
  theme: ThemeName;
  setTheme: (t: ThemeName) => void;
  density: Density;
  setDensity: (d: Density) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const THEME_KEY = "hyperion.theme";
const DENSITY_KEY = "hyperion.density";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>("light");
  const [density, setDensityState] = useState<Density>("comfortable");

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) as ThemeName | null;
    const savedDensity = localStorage.getItem(DENSITY_KEY) as Density | null;
    if (savedTheme && THEME_META[savedTheme]) setThemeState(savedTheme);
    else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) setThemeState("dark");
    if (savedDensity) setDensityState(savedDensity);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-density", density);
  }, [density]);

  const setTheme = useCallback((t: ThemeName) => {
    setThemeState(t);
    localStorage.setItem(THEME_KEY, t);
  }, []);

  const setDensity = useCallback((d: Density) => {
    setDensityState(d);
    localStorage.setItem(DENSITY_KEY, d);
  }, []);

  const value = useMemo(() => ({ theme, setTheme, density, setDensity }), [theme, setTheme, density, setDensity]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
