<script setup>
import { ArrowUpRight } from "lucide-vue-next";
import { useTilt3D } from "@/composables/useTilt3D";

defineProps({
  project: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["select"]);
const { cardStyle, onMouseMove, onMouseLeave } = useTilt3D(8);
</script>

<template>
  <article
    class="project-card glass-panel tilt-card"
    :style="cardStyle"
    tabindex="0"
    role="button"
    :aria-label="`Inspect ${project.title}`"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
    @click="emit('select', project)"
    @keydown.enter="emit('select', project)"
  >
    <div class="card-glare"></div>

    <div class="project-thumb-wrap tilt-card-inner">
      <img :src="project.image" :alt="project.title" class="project-thumb" loading="lazy" />
      <span class="project-year font-mono">{{ project.year }}</span>
    </div>

    <div class="project-body tilt-card-inner">
      <div class="project-meta">
        <span class="project-category">{{ project.category }}</span>
        <span class="project-arrow">
          <ArrowUpRight :size="17" />
        </span>
      </div>

      <h3 class="project-title font-display">{{ project.title }}</h3>
      <p class="project-summary">{{ project.summary }}</p>

      <div class="project-tags">
        <span v-for="tag in project.tags" :key="tag" class="tag-pill">{{ tag }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.project-card {
  position: relative;
  border-radius: 24px;
  padding: 0.9rem;
  cursor: pointer;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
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
  transform: scale(1.05);
}

.project-year {
  position: absolute;
  top: 0.7rem;
  right: 0.7rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  background: rgba(7, 11, 20, 0.72);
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
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.45rem;
}

.project-category {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.project-arrow {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-glass);
  color: var(--text-secondary);
  transition: transform 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.project-card:hover .project-arrow {
  transform: translate(2px, -2px);
  color: var(--text-primary);
  border-color: var(--border-glow);
}

.project-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.project-summary {
  font-size: 0.92rem;
  color: var(--text-secondary);
  margin-bottom: 1.1rem;
  flex: 1;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.tag-pill {
  padding: 0.26rem 0.65rem;
  border-radius: 999px;
  font-size: 0.75rem;
  color: var(--text-secondary);
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid var(--border-glass);
}
</style>
