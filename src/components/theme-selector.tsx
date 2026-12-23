"use client";

import { useTranslations } from "next-intl";
import { useLayoutEffect, useRef, type ChangeEvent } from "react";
import styles from "./theme-selector.module.css";
import {
  isThemePreference,
  THEME_PREFERENCE_KEY,
  type ThemePreference,
} from "@/lib/theme";
import { Select } from "@/components/ui/form";

function readThemePreference(): ThemePreference {
  try {
    const storedPreference = window.localStorage.getItem(THEME_PREFERENCE_KEY);
    return isThemePreference(storedPreference) ? storedPreference : "system";
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
    return "system";
  }
}

function applyTheme(preference: ThemePreference, systemPrefersDark: boolean) {
  const root = document.documentElement;
  root.classList.toggle(
    "dark",
    preference === "dark" || (preference === "system" && systemPrefersDark),
  );
  root.dataset.themePreference = preference;
}

export function ThemeSelector() {
  const t = useTranslations("Theme");
  const selectRef = useRef<HTMLSelectElement>(null);
  const preferenceRef = useRef<ThemePreference>("system");

  useLayoutEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    preferenceRef.current = readThemePreference();
    if (selectRef.current) {
      selectRef.current.value = preferenceRef.current;
    }

    const syncTheme = () => {
      applyTheme(preferenceRef.current, mediaQuery.matches);
    };

    syncTheme();
    mediaQuery.addEventListener("change", syncTheme);
    return () => mediaQuery.removeEventListener("change", syncTheme);
  }, []);

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const preference = event.currentTarget.value;
    if (!isThemePreference(preference)) {
      event.currentTarget.value = preferenceRef.current;
      return;
    }

    preferenceRef.current = preference;
    try {
      window.localStorage.setItem(THEME_PREFERENCE_KEY, preference);
    } catch (error) {
      console.error("Unable to save the theme preference.", error);
    }

    applyTheme(
      preference,
      window.matchMedia("(prefers-color-scheme: dark)").matches,
    );
  }

  return (
    <div className={styles.selector}>
      <label htmlFor="theme-preference">{t("label")}</label>
      <Select
        ref={selectRef}
        id="theme-preference"
        defaultValue="system"
        onChange={handleChange}
        className={styles.select}
      >
        <option value="light">{t("light")}</option>
        <option value="dark">{t("dark")}</option>
        <option value="system">{t("system")}</option>
      </Select>
    </div>
  );
}
