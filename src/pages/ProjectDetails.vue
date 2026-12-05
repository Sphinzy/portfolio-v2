<script setup>
import { computed, watchEffect } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { ArrowLeft, ExternalLink, Github, CheckCircle2, Calendar, UserCheck } from "lucide-vue-next";
import { useLanguage } from "@/composables/useLanguage";
import { useJsonResource } from "@/services/dataService";
import StateFeedback from "@/components/common/StateFeedback.vue";

const route = useRoute();
const { pick, t } = useLanguage();
const { data, loading, error, reload } = useJsonResource("projects.json");

const project = computed(() => {
  const list = data.value?.projects || [];
  return list.find((item) => item.slug === route.params.slug) || null;
});

watchEffect(() => {
  if (project.value) {
    document.title = `${pick(project.value.title)} | Chum Satsya`;
  }
});
</script>

<template>
  <section class="page-section">
    <div class="container-portfolio">
      <RouterLink to="/projects" class="back-link">
        <ArrowLeft :size="16" />
        <span>{{ t("projects.backToProjects") }}</span>
      </RouterLink>

      <StateFeedback
        v-if="loading || error"
        :loading="loading"
        :error="error"
        @retry="reload"
      />

      <div v-else-if="project" class="detail-shell glass-panel">
        <div class="detail-media">
          <img :src="project.image" :alt="pick(project.title)" class="detail-img" />
        </div>

        <div class="detail-body">
          <div class="detail-meta-row">
            <span class="detail-category font-mono">{{ project.category }}</span>
            <span class="detail-pill font-mono">
              <Calendar :size="13" />
              {{ project.year }}
            </span>
            <span class="detail-pill">
              <UserCheck :size="13" />
              {{ t("projects.roleLabel") }}: {{ pick(project.role) }}
            </span>
          </div>

          <h1 class="detail-title font-display">{{ pick(project.title) }}</h1>
          <p class="detail-summary">{{ pick(project.details || project.description) }}</p>

          <div v-if="project.highlights?.length" class="detail-section">
            <h2 class="detail-heading font-display">{{ t("projects.highlightsHeading") }}</h2>
            <ul class="highlights-list">
              <li v-for="(item, idx) in project.highlights" :key="idx">
                <CheckCircle2 :size="16" class="check-icon" />
                <span>{{ pick(item) }}</span>
              </li>
            </ul>
          </div>

          <div class="detail-section">
            <h2 class="detail-heading font-display">{{ t("projects.techHeading") }}</h2>
            <div class="tech-list">
              <span v-for="tech in project.technologies" :key="tech" class="tech-pill">
                {{ tech }}
              </span>
            </div>
          </div>

          <div class="detail-actions">
            <a
              v-if="project.demo"
              :href="project.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary-3d"
            >
              <span>{{ t("projects.liveDemo") }}</span>
              <ExternalLink :size="16" />
            </a>
            <span v-else class="unavailable-chip">
              {{ t("projects.demoUnavailable") }}
            </span>

            <a
              v-if="project.github"
              :href="project.github"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary-glass"
            >
              <Github :size="16" />
              <span>{{ t("projects.githubRepo") }}</span>
            </a>
            <span v-else class="unavailable-chip">
              <Github :size="15" />
              {{ t("projects.repoUnavailable") }}
            </span>
          </div>
        </div>
      </div>

      <div v-else class="not-found-box glass-panel">
        <h2 class="font-display">{{ t("projects.notFoundTitle") }}</h2>
        <p>{{ t("projects.notFoundDesc") }}</p>
        <RouterLink to="/projects" class="btn-primary-3d">
          {{ t("projects.backToProjects") }}
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--text-secondary);
  font-size: 0.92rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  transition: color 0.2s ease, transform 0.2s ease;
}

.back-link:hover {
  color: var(--accent-cyan);
  transform: translateX(-3px);
}

.detail-shell {
  border-radius: 28px;
  padding: 1.65rem;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 2.25rem;
  align-items: start;
}

.detail-media {
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.detail-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.85rem;
}

.detail-category {
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-cyan);
}

.detail-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  font-size: 0.76rem;
  color: var(--text-secondary);
  border: 1px solid var(--border-glass);
}

.detail-title {
  font-size: clamp(1.65rem, 3vw, 2.3rem);
  font-weight: 700;
  margin-bottom: 0.85rem;
}

.detail-summary {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

.detail-section {
  margin-bottom: 1.5rem;
}

.detail-heading {
  font-size: 1.04rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.highlights-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.highlights-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  color: var(--text-secondary);
  font-size: 0.94rem;
}

.check-icon {
  color: #22c55e;
  flex-shrink: 0;
  margin-top: 0.22rem;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tech-pill {
  padding: 0.34rem 0.8rem;
  border-radius: 999px;
  font-size: 0.8rem;
  color: var(--text-primary);
  background: rgba(99, 102, 241, 0.14);
  border: 1px solid rgba(99, 102, 241, 0.3);
}

.detail-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
  padding-top: 0.75rem;
}

.unavailable-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.7rem 1.15rem;
  border-radius: 999px;
  font-size: 0.84rem;
  color: var(--text-muted);
  border: 1px dashed var(--border-glass);
}

.not-found-box {
  border-radius: 26px;
  padding: 2.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.not-found-box p {
  color: var(--text-secondary);
}

@media (max-width: 920px) {
  .detail-shell {
    grid-template-columns: 1fr;
  }
}
</style>
