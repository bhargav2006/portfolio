// Verdant Signal v1.2 — theme helper for plain JS, React, and Vite.
// Import initializeTheme() early in your entry file, then call toggleTheme()
// from the theme button. The CSS expects <html data-theme="light|dark">.

const STORAGE_KEY = "theme";
const THEME_COLORS = {
  light: "#F6F8F5",
  dark: "#0E1111"
};

let mediaQuery = null;
let mediaChangeHandler = null;
let isInitialized = false;

function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function getSystemTheme() {
  try {
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

function updateMetaThemeColor(theme) {
  if (typeof document === "undefined") return;
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  meta.content = THEME_COLORS[theme] || THEME_COLORS.light;
}

function updateThemeButtons(theme) {
  if (typeof document === "undefined") return;
  const isDark = theme === "dark";
  document.querySelectorAll(".theme-btn").forEach((button) => {
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    button.setAttribute("aria-pressed", String(isDark));
    // SVG icon update if present
    const svgIcon = button.querySelector("svg");
    if (svgIcon) {
      svgIcon.innerHTML = isDark
        ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    button.dataset.currentTheme = theme;
  });
}

function applyTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  if (typeof document === "undefined") return nextTheme;

  document.documentElement.dataset.theme = nextTheme;
  document.documentElement.setAttribute("data-theme", nextTheme);
  document.documentElement.style.colorScheme = nextTheme;
  updateMetaThemeColor(nextTheme);
  updateThemeButtons(nextTheme);

  if (typeof window !== "undefined" && typeof window.CustomEvent === "function") {
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme: nextTheme } }));
  }
  return nextTheme;
}

/** Apply a theme. Explicit user choices are saved by default. */
export function setTheme(theme, { persist = true } = {}) {
  const nextTheme = applyTheme(theme);
  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Theme changes still work for the current page if storage is unavailable.
    }
  }
  return nextTheme;
}

/**
 * Initialize once near application startup. A stored choice wins; otherwise,
 * use the system preference without writing an automatic default to storage.
 */
export function initializeTheme() {
  if (typeof document === "undefined" || typeof window === "undefined") return "light";

  const initialTheme = readStoredTheme() ?? getSystemTheme();
  applyTheme(initialTheme);

  if (mediaQuery && mediaChangeHandler) {
    mediaQuery.removeEventListener?.("change", mediaChangeHandler);
    mediaQuery.removeListener?.(mediaChangeHandler);
  }

  try {
    mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)") ?? null;
    mediaChangeHandler = (event) => {
      if (readStoredTheme() === null) applyTheme(event.matches ? "dark" : "light");
    };
    if (mediaQuery?.addEventListener) mediaQuery.addEventListener("change", mediaChangeHandler);
    else mediaQuery?.addListener?.(mediaChangeHandler);
  } catch {
    mediaQuery = null;
    mediaChangeHandler = null;
  }

  isInitialized = true;
  return initialTheme;
}

/** Toggle and persist the visitor's chosen theme. */
export function toggleTheme() {
  if (typeof document === "undefined") return "light";
  const current = document.documentElement.dataset.theme || (isInitialized ? "light" : initializeTheme());
  return setTheme(current === "dark" ? "light" : "dark", { persist: true });
}

// Global API for non-module scripts. ES module imports are preferred.
if (typeof window !== "undefined") {
  window.VerdantTheme = { setTheme, initializeTheme, toggleTheme };
}
