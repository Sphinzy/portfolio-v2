<script setup>
import { ref, computed, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { Sun, Moon, Menu, X, Languages } from "lucide-vue-next";
import { useTheme } from "@/composables/useTheme";
import { useLanguage } from "@/composables/useLanguage";
import logo from "@/assets/images/logo.PNG";

const props = defineProps({
  brand: {
    type: String,
    default: "SATSYA.DEV",
  },
});

const route = useRoute();
const { theme, toggleTheme } = useTheme();
const { lang, setLanguage, t } = useLanguage();
const mobileOpen = ref(false);

const brandMain = computed(() => {
  const idx = props.brand.indexOf(".");
  return idx !== -1 ? props.brand.slice(0, idx) : props.brand;
});

const brandExt = computed(() => {
  const idx = props.brand.indexOf(".");
  return idx !== -1 ? props.brand.slice(idx).toLowerCase() : "";
});

const navLinks = computed(() => [
  { label: t("nav.home"), to: "/" },
  { label: t("nav.about"), to: "/about" },
  { label: t("nav.projects"), to: "/projects" },
  { label: t("nav.certificates"), to: "/certificates" },
  { label: t("nav.contact"), to: "/contact" },
]);

function isRouteActive(to) {
  if (to === "/") return route.path === "/";
  return route.path === to || route.path.startsWith(`${to}/`);
}

function closeMobile() {
  mobileOpen.value = false;
}

watch(
  () => route.path,
  () => {
    mobileOpen.value = false;
  }
);
</script>

<template>
  <header class="nav-wrapper">
    <nav class="nav-pill glass-panel" aria-label="Main navigation">
      <RouterLink to="/" class="brand-link" @click="closeMobile">
        <span class="brand-icon">
          <img :src="logo" class="brand-logo" alt="Logo" />
        </span>
        <span class="brand-text">
          {{ brandMain }}<span v-if="brandExt" class="brand-ext">{{ brandExt }}</span>
        </span>
      </RouterLink>

      <ul class="nav-links">
        <li v-for="item in navLinks" :key="item.to">
          <RouterLink
            :to="item.to"
            class="nav-item"
            :class="{ active: isRouteActive(item.to) }"
          >
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="nav-actions">
        <!-- Language Switcher: EN | ខ្មែរ -->
        <div class="lang-switch" role="group" aria-label="Language switcher">
          <button
            type="button"
            class="lang-btn lang-btn-en"
            :class="{ active: lang === 'en' }"
            :aria-label="t('nav.switchToEn')"
            @click="setLanguage('en')"
          >
            EN
          </button>
          <span class="lang-divider" aria-hidden="true">|</span>
          <button
            type="button"
            class="lang-btn lang-btn-kh"
            :class="{ active: lang === 'kh' }"
            :aria-label="t('nav.switchToKh')"
            @click="setLanguage('kh')"
          >
            ខ្មែរ
          </button>
        </div>

        <!-- Theme Switcher -->
        <button
          type="button"
          class="icon-btn"
          :aria-label="theme === 'dark' ? t('nav.toggleThemeLight') : t('nav.toggleThemeDark')"
          @click="toggleTheme"
        >
          <Sun v-if="theme === 'dark'" :size="17" />
          <Moon v-else :size="17" />
        </button>

        <button
          type="button"
          class="icon-btn mobile-toggle"
          :aria-label="mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')"
          :aria-expanded="mobileOpen"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="18" />
          <Menu v-else :size="18" />
        </button>
      </div>
    </nav>

    <!-- Mobile Navigation Drawer -->
    <div v-if="mobileOpen" class="mobile-drawer glass-panel">
      <RouterLink
        v-for="item in navLinks"
        :key="item.to"
        :to="item.to"
        class="mobile-link"
        :class="{ active: isRouteActive(item.to) }"
        @click="closeMobile"
      >
        <span>{{ item.label }}</span>
      </RouterLink>

      <div class="mobile-controls">
        <div class="mobile-lang-row">
          <span class="mobile-ctrl-label">
            <Languages :size="15" />
            <span>{{ lang === "en" ? "Language" : "ភាសា" }}</span>
          </span>
          <div class="lang-switch">
            <button
              type="button"
              class="lang-btn lang-btn-en"
              :class="{ active: lang === 'en' }"
              @click="setLanguage('en')"
            >
              EN
            </button>
            <span class="lang-divider" aria-hidden="true">|</span>
            <button
              type="button"
              class="lang-btn lang-btn-kh"
              :class="{ active: lang === 'kh' }"
              @click="setLanguage('kh')"
            >
              ខ្មែរ
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav-wrapper {
  position: fixed;
  top: 1.05rem;
  left: 0;
  right: 0;
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 1rem;
  pointer-events: none;
}

.nav-pill {
  pointer-events: auto;
  width: 100%;
  max-width: 1120px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.55rem 0.85rem 0.55rem 1.05rem;
  border-radius: 999px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--font-en);
  font-weight: 700;
  font-size: 0.98rem;
  letter-spacing: 0.03em;
  white-space: nowrap;
  flex-shrink: 0;
}

.brand-text {
  font-family: var(--font-en);
}

.brand-ext {
  color: #1b90a7;
}

.brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: #1b90a7;
  color: #ffffff;
  flex-shrink: 0;
}

.brand-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  border-radius: 10px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  list-style: none;
}

.nav-item {
  position: relative;
  display: inline-block;
  padding: 0.45rem 0.72rem;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-secondary);
  white-space: nowrap;
  background: transparent;
  transition: color 0.2s ease;
}

.nav-item::after {
  content: "";
  position: absolute;
  left: 0.72rem;
  right: 0.72rem;
  bottom: 0.14rem;
  height: 2px;
  border-radius: 999px;
  background: #1b90a7;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.22s ease;
}

.nav-item:hover,
.nav-item.active {
  color: #1b90a7;
}

.nav-item:hover::after,
.nav-item.active::after {
  transform: scaleX(1);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.lang-switch {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.2rem 0.35rem;
}

.lang-btn {
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.84rem;
  font-weight: 600;
  line-height: 1.2;
  padding: 0.15rem 0.25rem;
  cursor: pointer;
  transition: color 0.2s ease;
}

.lang-btn-en {
  font-family: var(--font-en) !important;
}

.lang-btn-kh {
  font-family: var(--font-kh) !important;
}

.lang-btn:hover,
.lang-btn.active {
  color: #1b90a7;
}

.lang-divider {
  color: var(--text-muted);
  font-family: var(--font-en);
  font-size: 0.82rem;
  user-select: none;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid var(--border-glass);
  background: transparent;
  color: var(--text-primary);
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.icon-btn:hover {
  border-color: #1b90a7;
  color: #1b90a7;
  transform: translateY(-1px);
}

.mobile-toggle {
  display: none;
}

.mobile-drawer {
  pointer-events: auto;
  margin-top: 0.65rem;
  width: 100%;
  max-width: 1120px;
  border-radius: 22px;
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-link {
  padding: 0.68rem 1rem;
  border-radius: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s ease;
}

.mobile-link span {
  position: relative;
  display: inline-block;
  padding-bottom: 0.22rem;
}

.mobile-link span::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  border-radius: 999px;
  background: #1b90a7;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.22s ease;
}

.mobile-link:hover,
.mobile-link.active {
  color: #1b90a7;
}

.mobile-link:hover span::after,
.mobile-link.active span::after {
  transform: scaleX(1);
}

.mobile-controls {
  margin-top: 0.45rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--border-glass);
}

.mobile-lang-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.25rem 0.4rem;
}

.mobile-ctrl-label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  color: var(--text-secondary);
}

@media (max-width: 960px) {
  .nav-links {
    display: none;
  }
  .mobile-toggle {
    display: inline-flex;
  }
}

@media (max-width: 640px) {
  .nav-wrapper {
    top: 0.75rem;
    padding: 0 0.75rem;
  }
  .nav-pill {
    padding: 0.48rem 0.6rem 0.48rem 0.8rem;
    gap: 0.45rem;
  }
  .brand-link {
    font-size: 0.9rem;
    gap: 0.42rem;
  }
  .brand-icon {
    width: 28px;
    height: 28px;
  }
  .nav-actions {
    gap: 0.32rem;
  }
  .lang-switch {
    gap: 0.2rem;
    padding: 0.15rem 0.2rem;
  }
  .lang-btn {
    font-size: 0.78rem;
    padding: 0.12rem 0.2rem;
  }
  .icon-btn {
    width: 34px;
    height: 34px;
  }
}
</style>
