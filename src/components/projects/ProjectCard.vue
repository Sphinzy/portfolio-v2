<script setup>
import { RouterLink } from "vue-router";
import { ArrowUpRight, Github, ExternalLink } from "lucide-vue-next";
import { useTilt3D } from "@/composables/useTilt3D";
import { useLanguage } from "@/composables/useLanguage";

defineProps({
  project: {
    type: Object,
    required: true,
  },
});

const { cardStyle, onMouseMove, onMouseLeave } = useTilt3D(8);
const { pick, t } = useLanguage();
</script>

<template>
  <article
    class="project-card glass-panel tilt-card"
    :style="cardStyle"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
  >
    <div class="card-glare"></div>

    <RouterLink
      :to="`/projects/${project.slug}`"
      class="project-thumb-wrap tilt-card-inner"
      :aria-label="pick(project.title)"
    >
      <img
        :src="project.image"
        :alt="pick(project.title)"
        class="project-thumb"
        loading="lazy"
      />
      <span class="project-year font-mono">{{ project.year }}</span>
    </RouterLink>

    <div class="project-body tilt-card-inner">
      <div class="project-meta">
        <span class="project-category">{{ project.category }}</span>
        <span class="project-role-chip">{{ pick(project.role) }}</span>
      </div>

      <RouterLink :to="`/projects/${project.slug}`" class="project-title-link">
        <h3 class="project-title font-display">{{ pick(project.title) }}</h3>
      </RouterLink>

      <p class="project-summary">{{ pick(project.description) }}</p>

      <div class="project-tags">
        <span v-for="tag in project.technologies" :key="tag" class="tag-pill">{{ tag }}</span>
      </div>

      <div class="project-footer">
        <RouterLink :to="`/projects/${project.slug}`" class="details-link">
          <span>{{ t("projects.viewDetails") }}</span>
          <ArrowUpRight :size="15" />
        </RouterLink>

        <div class="external-links">
          <a
            v-if="project.github"
            :href="project.github"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-icon-btn"
            :aria-label="t('projects.githubRepo')"
            :title="t('projects.githubRepo')"
          >
            <Github :size="15" />
          </a>
          <a
            v-if="project.demo"
            :href="project.demo"
            target="_blank"
            rel="noopener noreferrer"
            class="ext-icon-btn"
            :aria-label="t('projects.liveDemo')"
            :title="t('projects.liveDemo')"
          >
            <ExternalLink :size="15" />
          </a>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  position: relative;
  border-radius: 24px;
  padding: 0.95rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
}

.project-card:hover {
  border-color: var(--border-glow);
}

.card-glare {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at var(--glare-x, 50%) var(--glare-y, 50%),
    rgba(255, 255, 255, 0.12),
    transparent 55%
  );
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.project-card:hover .card-glare {
  opacity: 1;
}

.project-thumb-wrap {
  position: relative;
  display: block;
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.project-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.project-card:hover .project-thumb {
  transform: scale(1.04);
}

.project-year {
  position: absolute;
  top: 0.7rem;
  right: 0.7rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  background: rgba(7, 11, 20, 0.75);
  color: #e2e8f0;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.project-body {
  padding: 0 0.35rem 0.35rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.project-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
}

.project-category {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.project-role-chip {
  font-size: 0.74rem;
  color: var(--text-muted);
}

.project-title-link:hover .project-title {
  color: var(--accent-cyan);
}

.project-title {
  font-size: 1.18rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  transition: color 0.2s ease;
}

.project-summary {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
  flex: 1;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
  margin-bottom: 1.1rem;
}

.tag-pill {
  padding: 0.24rem 0.62rem;
  border-radius: 999px;
  font-size: 0.74rem;
  color: var(--text-secondary);
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid var(--border-glass);
}

.project-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-glass);
}

.details-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--text-primary);
  transition: color 0.2s ease, transform 0.2s ease;
}

.details-link:hover {
  color: var(--accent-cyan);
  transform: translateX(2px);
}

.external-links {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.ext-icon-btn {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-glass);
  color: var(--text-secondary);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.ext-icon-btn:hover {
  color: var(--text-primary);
  border-color: var(--border-glow);
}
</style>
