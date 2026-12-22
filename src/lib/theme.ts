export const THEME_PREFERENCE_KEY = "zika-theme-preference";

export const THEME_PREFERENCES = ["light", "dark", "system"] as const;

export type ThemePreference = (typeof THEME_PREFERENCES)[number];

export function isThemePreference(value: unknown): value is ThemePreference {
  return THEME_PREFERENCES.some((preference) => preference === value);
}

export const themeBootstrapScript = `(() => {
  let preference = "system";
  try {
    const savedPreference = localStorage.getItem("${THEME_PREFERENCE_KEY}");
    if (
      savedPreference === "light" ||
      savedPreference === "dark" ||
      savedPreference === "system"
    ) {
      preference = savedPreference;
    }
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
  }

  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;
  const root = document.documentElement;
  root.classList.toggle(
    "dark",
    preference === "dark" || (preference === "system" && systemPrefersDark),
  );
  root.dataset.themePreference = preference;
})();`;
