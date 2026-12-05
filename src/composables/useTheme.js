import { ref } from "vue";

const STORAGE_KEY = "portfolio-theme";
const theme = ref("dark");
let initialized = false;

function applyTheme(nextTheme) {
  const valid = nextTheme === "light" ? "light" : "dark";
  theme.value = valid;
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", valid);
  }
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(STORAGE_KEY, valid);
  }
}

export function initTheme() {
  if (initialized) return;
  initialized = true;
  if (typeof localStorage !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
      return;
    }
  }
  applyTheme("dark");
}

export function useTheme() {
  initTheme();

  function toggleTheme() {
    applyTheme(theme.value === "dark" ? "light" : "dark");
  }

  return {
    theme,
    setTheme: applyTheme,
    toggleTheme,
  };
}
