<script setup>
import { computed, ref } from "vue";
import { Layers } from "lucide-vue-next";
import { useLanguage } from "@/composables/useLanguage";
import { useJsonResource } from "@/services/dataService";
import ProjectCard from "@/components/projects/ProjectCard.vue";
import StateFeedback from "@/components/common/StateFeedback.vue";

const { t } = useLanguage();
const { data, loading, error, reload } = useJsonResource("projects.json");

const selectedCategory = ref("ALL");

const categories = computed(() => {
  const list = data.value?.projects || [];
  const unique = [...new Set(list.map((p) => p.category))];
  return ["ALL", ...unique];
});

const filteredProjects = computed(() => {
  const list = data.value?.projects || [];
  if (selectedCategory.value === "ALL") return list;
  return list.filter((p) => p.category === selectedCategory.value);
});
</script>

<template>
  <section class="page-section">
    <div class="container-portfolio">
      <div class="section-header">
        <div>
          <span class="section-kicker">
            <Layers :size="14" />
            {{ t("projects.kicker") }}
          </span>
          <h1 class="section-title">{{ t("projects.title") }}</h1>
          <p class="section-subtitle">{{ t("projects.subtitle") }}</p>
        </div>

        <div
          v-if="!loading && !error"
          class="filter-bar glass-panel"
          role="tablist"
          aria-label="Filter projects"
        >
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
            {{ cat === "ALL" ? t("projects.allCategories") : cat }}
          </button>
        </div>
      </div>

      <StateFeedback
        v-if="loading || error"
        :loading="loading"
        :error="error"
        @retry="reload"
      />

      <div v-else class="projects-grid">
        <ProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.filter-bar {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding: 0.35rem;
  border-radius: 999px;
  max-width: 100%;
}

.filter-btn {
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.filter-btn:hover {
  color: var(--text-primary);
}

.filter-btn.active {
  background: #1b90a7;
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
  .section-header {
    gap: 1.15rem;
    margin-bottom: 1.75rem;
  }
  .filter-bar {
    display: flex;
    flex-wrap: nowrap;
    width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    -webkit-overflow-scrolling: touch;
  }
  .filter-bar::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }
  .filter-btn {
    padding: 0.42rem 0.85rem;
    font-size: 0.82rem;
  }
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
