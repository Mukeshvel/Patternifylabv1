export const themeStorageKey = "patternify-theme";
export const lightStartHour = 6;
export const darkStartHour = 18;

export const themeInitializationScript = `
  try {
    const mode = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    const hour = new Date().getHours();
    if (mode === "dark" || (mode === "auto" && (hour < ${lightStartHour} || hour >= ${darkStartHour}))) {
      document.documentElement.dataset.theme = "dark";
    }
  } catch {}
`;
