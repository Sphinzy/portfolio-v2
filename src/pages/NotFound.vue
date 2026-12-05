<script setup>
import { RouterLink } from "vue-router";
import { Home } from "lucide-vue-next";
import { useLanguage } from "@/composables/useLanguage";

const { t } = useLanguage();
</script>

<template>
  <section class="page-section not-found-section">
    <div class="container-portfolio">
      <div class="not-found-card glass-panel">
        <span class="code-404 font-mono gradient-text">404</span>
        <h1 class="font-display">{{ t("common.notFoundTitle") }}</h1>
        <p>{{ t("common.notFoundDesc") }}</p>
        <RouterLink to="/" class="btn-primary-3d">
          <Home :size="16" />
          <span>{{ t("common.goHome") }}</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found-section {
  display: flex;
  align-items: center;
}

.not-found-card {
  max-width: 520px;
  margin: 0 auto;
  padding: 3rem 2rem;
  border-radius: 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
}

.code-404 {
  font-size: 4rem;
  font-weight: 700;
  line-height: 1;
}

.not-found-card p {
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
}
</style>
