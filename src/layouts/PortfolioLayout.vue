<script setup>
import { RouterView } from "vue-router";
import ThreeBackground from "@/components/ThreeBackground.vue";
import Navbar from "@/components/navigation/Navbar.vue";
import { useTheme } from "@/composables/useTheme";
import { useLanguage } from "@/composables/useLanguage";
import { useJsonResource } from "@/services/dataService";

const { theme } = useTheme();
const { pick, t } = useLanguage();
const { data: profile } = useJsonResource("profile.json");
</script>

<template>
  <div class="portfolio-root">
    <!-- Subtle ambient CSS glow behind WebGL scene -->
    <div
      class="ambient-orb"
      style="width: 480px; height: 480px; top: -120px; left: -120px; background: #6366f1;"
      aria-hidden="true"
    ></div>
    <div
      class="ambient-orb"
      style="width: 420px; height: 420px; bottom: 8%; right: -100px; background: #22d3ee;"
      aria-hidden="true"
    ></div>

    <!-- Real-time interactive Three.js 3D backdrop -->
    <ThreeBackground :theme="theme" />

    <Navbar :brand="profile?.brand || 'SATSYA.DEV'" />

    <main>
      <RouterView v-slot="{ Component }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer class="portfolio-footer">
      <div class="container-portfolio footer-inner">
        <span>
          © {{ new Date().getFullYear() }}
          {{ profile ? pick(profile.name) : "Chum Satsya" }}
        </span>
        <span class="footer-note font-mono">{{ t("common.footerCredit") }}</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.portfolio-root {
  position: relative;
  min-height: 100vh;
}

.portfolio-footer {
  position: relative;
  z-index: 2;
  padding: 1.85rem 0 2.5rem;
  border-top: 1px solid var(--border-glass);
  color: var(--text-muted);
  font-size: 0.85rem;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
}

.footer-note {
  font-size: 0.78rem;
}
</style>
