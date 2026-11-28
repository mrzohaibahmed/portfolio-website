export const THEME_STORAGE_KEY = "theme";
export type Theme = "light" | "dark";

export const themeColors: Record<Theme, string> = {
  light: "#ffffff",
  dark: "#000000",
};

/**
 * Runs before first paint (inlined in <head>) so a saved dark-mode choice
 * never flashes the light theme. Light is the default.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t;}}catch(e){}})();`;
