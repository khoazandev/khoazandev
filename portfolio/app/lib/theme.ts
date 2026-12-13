export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "portfolio-theme";

export const THEME_COLORS: Record<Theme, string> = {
  dark: "#090a0f",
  light: "#f8fafc",
};

export function parseTheme(value: string | null | undefined): Theme {
  return value === "light" ? "light" : "dark";
}

/**
 * Inline script executed synchronously in <head> before hydration
 * to prevent Light-mode FOUC. Must stay aligned with ThemeProvider.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})==="light"?"light":"dark";document.documentElement.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?${JSON.stringify(THEME_COLORS.light)}:${JSON.stringify(THEME_COLORS.dark)});}catch(e){}})();`;
