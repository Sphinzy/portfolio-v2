<script setup>
import { ref } from "vue";
import { Sun, Moon, Menu, X, Box } from "lucide-vue-next";

defineProps({
  brand: {
    type: String,
    required: true,
  },
  theme: {
    type: String,
    default: "dark",
  },
});

const emit = defineEmits(["toggle-theme"]);
const mobileOpen = ref(false);

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function closeMobile() {
  mobileOpen.value = false;
}
</script>

<template>
  <header class="nav-wrapper">
    <nav class="nav-pill glass-panel" aria-label="Main navigation">
      <a href="#home" class="brand-link">
        <span class="brand-icon">
          <Box :size="18" />
        </span>
        <span class="font-display">{{ brand }}</span>
      </a>

      <ul class="nav-links">
        <li v-for="item in navLinks" :key="item.href">
          <a :href="item.href" class="nav-item">{{ item.label }}</a>
        </li>
      </ul>

      <div class="nav-actions">
        <button
          type="button"
          class="icon-btn"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="emit('toggle-theme')"
        >
          <Sun v-if="theme === 'dark'" :size="17" />
          <Moon v-else :size="17" />
        </button>

        <a href="#contact" class="hire-chip">Let's Talk</a>

        <button
          type="button"
          class="icon-btn mobile-toggle"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="18" />
          <Menu v-else :size="18" />
        </button>
      </div>
    </nav>

    <div v-if="mobileOpen" class="mobile-drawer glass-panel">
      <a
        v-for="item in navLinks"
        :key="item.href"
        :href="item.href"
        class="mobile-link"
        @click="closeMobile"
      >
        {{ item.label }}
      </a>
    </div>
  </header>
</template>

<style scoped>
.nav-wrapper {
  position: fixed;
  top: 1.15rem;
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
  max-width: 820px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 0.75rem 0.55rem 1.1rem;
  border-radius: 999px;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-weight: 700;
  font-size: 0.98rem;
  letter-spacing: 0.04em;
}

.brand-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-indigo));
  color: #ffffff;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  list-style: none;
}

.nav-item {
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s ease, background-color 0.2s ease;
}

.nav-item:hover {
  color: var(--text-primary);
  background: rgba(148, 163, 184, 0.12);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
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
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
}

.icon-btn:hover {
  border-color: var(--border-glow);
  background: rgba(148, 163, 184, 0.12);
  transform: translateY(-1px);
}

.hire-chip {
  padding: 0.48rem 1rem;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--accent-indigo), var(--accent-violet));
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 600;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.hire-chip:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px -4px rgba(99, 102, 241, 0.55);
}

.mobile-toggle {
  display: none;
}

.mobile-drawer {
  pointer-events: auto;
  margin-top: 0.65rem;
  width: 100%;
  max-width: 820px;
  border-radius: 20px;
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mobile-link {
  padding: 0.7rem 1rem;
  border-radius: 12px;
  font-weight: 500;
  color: var(--text-secondary);
}

.mobile-link:hover {
  color: var(--text-primary);
  background: rgba(148, 163, 184, 0.1);
}

@media (max-width: 720px) {
  .nav-links,
  .hire-chip {
    display: none;
  }
  .mobile-toggle {
    display: inline-flex;
  }
}
</style>
