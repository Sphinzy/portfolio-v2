<script setup>
import { computed, ref } from "vue";
import { Layers, ExternalLink, Github, X } from "lucide-vue-next";
import ProjectCard from "./ProjectCard.vue";

const props = defineProps({
  projects: {
    type: Array,
    required: true,
  },
});

const selectedCategory = ref("All");
const activeProject = ref(null);

const categories = computed(() => {
  const unique = new Set(props.projects.map((p) => p.category));
  return ["All", ...unique];
});

const filteredProjects = computed(() => {
  if (selectedCategory.value === "All") return props.projects;
  return props.projects.filter((p) => p.category === selectedCategory.value);
});
</script>

<template>
  <section id="work" class="section-block">
    <div class="container-portfolio">
      <div class="section-header">
        <div>
          <span class="section-kicker">
            <Layers :size="14" />
            Selected Work
          </span>
          <h2 class="section-title">Crafted with depth & clarity.</h2>
          <p class="section-subtitle">
            Clean interfaces paired with subtle 3D visuals. Hover any card to feel the perspective,
            or click to inspect details.
          </p>
        </div>

        <div class="filter-bar glass-panel" role="tablist" aria-label="Filter projects">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            role="tab"
            :aria-selected="selectedCategory === cat"
            class="filter-btn"
            :class="{ active: selectedCategory === cat }"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="projects-grid">
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
          @select="activeProject = $event"
        />
      </div>
    </div>

    <!-- Detail Modal -->
    <Teleport to="body">
      <div
        v-if="activeProject"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        :aria-label="activeProject.title"
        @click.self="activeProject = null"
      >
        <div class="modal-card glass-panel">
          <button
            type="button"
            class="modal-close"
            aria-label="Close project details"
            @click="activeProject = null"
          >
            <X :size="18" />
          </button>

          <div class="modal-image-wrap">
            <img :src="activeProject.image" :alt="activeProject.title" class="modal-image" />
          </div>

          <div class="modal-content">
            <span class="modal-kicker font-mono">
              {{ activeProject.category }} · {{ activeProject.year }}
            </span>
            <h3 class="modal-title font-display">{{ activeProject.title }}</h3>
            <p class="modal-desc">{{ activeProject.details }}</p>

            <div class="modal-tags">
              <span v-for="tag in activeProject.tags" :key="tag" class="tag-pill">{{ tag }}</span>
            </div>

            <div class="modal-actions">
              <a
                :href="activeProject.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary-3d"
              >
                <span>Live Preview</span>
                <ExternalLink :size="16" />
              </a>
              <a
                :href="activeProject.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary-glass"
              >
                <Github :size="16" />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2.75rem;
}

.filter-bar {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding: 0.35rem;
  border-radius: 999px;
}

.filter-btn {
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.filter-btn:hover {
  color: var(--text-primary);
}

.filter-btn.active {
  background: linear-gradient(135deg, var(--accent-indigo), var(--accent-violet));
  color: #ffffff;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

@media (max-width: 980px) {
  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(2, 6, 23, 0.72);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.modal-card {
  position: relative;
  width: 100%;
  max-width: 640px;
  border-radius: 26px;
  padding: 1.25rem;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-close {
  position: absolute;
  top: 1.75rem;
  right: 1.75rem;
  z-index: 2;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(7, 11, 20, 0.75);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.modal-image-wrap {
  border-radius: 18px;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  margin-bottom: 1.25rem;
}

.modal-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.modal-content {
  padding: 0.25rem 0.5rem 0.5rem;
}

.modal-kicker {
  font-size: 0.78rem;
  color: var(--accent-cyan);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.modal-title {
  font-size: 1.65rem;
  margin: 0.35rem 0 0.75rem;
}

.modal-desc {
  color: var(--text-secondary);
  margin-bottom: 1.25rem;
}

.modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.5rem;
}

.tag-pill {
  padding: 0.28rem 0.7rem;
  border-radius: 999px;
  font-size: 0.76rem;
  color: var(--text-secondary);
  background: rgba(148, 163, 184, 0.12);
  border: 1px solid var(--border-glass);
}

.modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}
</style>
