<script setup>
import { computed } from "vue";
import { User, GraduationCap, Cpu, Briefcase, Compass, Target } from "lucide-vue-next";
import { useLanguage } from "@/composables/useLanguage";
import { useJsonResource } from "@/services/dataService";
import StateFeedback from "@/components/common/StateFeedback.vue";

const { pick, t } = useLanguage();

const { data: profile, loading: pLoading, error: pError, reload: reloadProfile } =
  useJsonResource("profile.json");
const { data: skillsData, loading: sLoading, error: sError, reload: reloadSkills } =
  useJsonResource("skills.json");
const { data: expData, loading: eLoading, error: eError, reload: reloadExp } =
  useJsonResource("experiences.json");

const loading = computed(() => pLoading.value || sLoading.value || eLoading.value);
const error = computed(() => pError.value || sError.value || eError.value);

function reloadAll() {
  reloadProfile();
  reloadSkills();
  reloadExp();
}
</script>

<template>
  <section class="page-section">
    <div class="container-portfolio">
      <div class="page-header">
        <span class="section-kicker">
          <User :size="14" />
          {{ t("about.kicker") }}
        </span>
        <h1 class="section-title">{{ t("about.title") }}</h1>
        <p class="section-subtitle">{{ t("about.subtitle") }}</p>
      </div>

      <StateFeedback
        v-if="loading || error"
        :loading="loading"
        :error="error"
        @retry="reloadAll"
      />

      <div v-else-if="profile" class="about-layout">
        <!-- Introduction & Profile Card -->
        <div class="intro-grid">
          <div class="glass-panel panel-box">
            <h2 class="panel-heading font-display">
              <User :size="19" class="heading-icon" />
              {{ t("about.introHeading") }}
            </h2>

            <div class="intro-paragraphs">
              <p v-for="(para, idx) in profile.detailedIntro" :key="idx">
                {{ pick(para) }}
              </p>
            </div>

            <div class="goals-box">
              <h3 class="sub-heading font-display">
                <Target :size="16" class="heading-icon" />
                {{ t("about.goalsHeading") }}
              </h3>
              <p>{{ pick(profile.careerGoals) }}</p>
            </div>
          </div>

          <div class="glass-panel panel-box">
            <h2 class="panel-heading font-display">
              <GraduationCap :size="19" class="heading-icon" />
              {{ t("about.educationHeading") }}
            </h2>

            <div class="edu-list">
              <div v-for="(edu, idx) in profile.education" :key="idx" class="edu-card">
                <span class="edu-period font-mono">{{ pick(edu.period) }}</span>
                <h3 class="edu-degree font-display">{{ pick(edu.degree) }}</h3>
                <p class="edu-inst">{{ pick(edu.institution) }}</p>
                <p class="edu-summary">{{ pick(edu.summary) }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Technical Skills -->
        <div v-if="skillsData?.categories" class="glass-panel panel-box">
          <h2 class="panel-heading font-display">
            <Cpu :size="19" class="heading-icon" />
            {{ t("about.skillsHeading") }}
          </h2>

          <div class="skills-grid">
            <div v-for="cat in skillsData.categories" :key="cat.id" class="skill-category-card">
              <h3 class="category-title font-mono">{{ pick(cat.title) }}</h3>
              <div class="skill-bars">
                <div v-for="skill in cat.items" :key="skill.name" class="skill-row">
                  <div class="skill-row-top">
                    <span class="skill-name">{{ skill.name }}</span>
                    <span class="skill-pct font-mono">{{ skill.level }}%</span>
                  </div>
                  <div class="skill-track">
                    <div class="skill-fill" :style="{ width: `${skill.level}%` }"></div>
                  </div>
                  <span class="skill-note">{{ pick(skill.note) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Experience & Interests -->
        <div class="bottom-grid">
          <div v-if="expData?.experiences" class="glass-panel panel-box">
            <h2 class="panel-heading font-display">
              <Briefcase :size="19" class="heading-icon" />
              {{ t("about.experienceHeading") }}
            </h2>

            <div class="timeline">
              <div v-for="item in expData.experiences" :key="item.id" class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-meta">
                  <span class="timeline-period font-mono">{{ pick(item.period) }}</span>
                  <span class="timeline-type">{{ pick(item.type) }}</span>
                </div>
                <h3 class="timeline-role font-display">
                  {{ pick(item.title) }}
                  <span class="company-accent">· {{ pick(item.company) }}</span>
                </h3>
                <p class="timeline-desc">{{ pick(item.description) }}</p>
                <div class="exp-tags">
                  <span v-for="tag in item.tags" :key="tag" class="tag-pill">{{ tag }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="glass-panel panel-box interests-box">
            <h2 class="panel-heading font-display">
              <Compass :size="19" class="heading-icon" />
              {{ t("about.interestsHeading") }}
            </h2>
            <div class="interests-list">
              <span v-for="(interest, idx) in profile.interests" :key="idx" class="interest-chip">
                {{ pick(interest) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-header {
  margin-bottom: 2.5rem;
}

.about-layout {
  display: flex;
  flex-direction: column;
  gap: 1.65rem;
}

.intro-grid,
.bottom-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.bottom-grid {
  grid-template-columns: 1.45fr 0.75fr;
  align-items: start;
}

.panel-box {
  border-radius: 26px;
  padding: 2rem;
}

.panel-heading {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 1.38rem;
  font-weight: 700;
  margin-bottom: 1.25rem;
}

.heading-icon {
  color: var(--accent-cyan);
  flex-shrink: 0;
}

.intro-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

.goals-box {
  padding: 1.15rem;
  border-radius: 16px;
  background: rgba(99, 102, 241, 0.08);
  border: 1px solid rgba(99, 102, 241, 0.25);
}

.sub-heading {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 1rem;
  margin-bottom: 0.45rem;
}

.goals-box p {
  font-size: 0.92rem;
  color: var(--text-secondary);
}

/* Education */
.edu-list {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.edu-card {
  padding: 1.15rem;
  border-radius: 16px;
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.05);
}

.edu-period {
  font-size: 0.75rem;
  color: var(--accent-cyan);
}

.edu-degree {
  font-size: 1.06rem;
  font-weight: 600;
  margin: 0.25rem 0 0.2rem;
}

.edu-inst {
  font-size: 0.88rem;
  color: var(--text-primary);
  margin-bottom: 0.4rem;
}

.edu-summary {
  font-size: 0.86rem;
  color: var(--text-secondary);
}

/* Skills */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.skill-category-card {
  padding: 1.25rem;
  border-radius: 18px;
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.05);
}

.category-title {
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent-cyan);
  margin-bottom: 1rem;
}

.skill-bars {
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.skill-row-top {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 0.32rem;
}

.skill-pct {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.skill-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.18);
  overflow: hidden;
  margin-bottom: 0.25rem;
}

.skill-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent-cyan), var(--accent-indigo), var(--accent-violet));
}

.skill-note {
  font-size: 0.76rem;
  color: var(--text-muted);
}

/* Timeline */
.timeline {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-left: 0.65rem;
  border-left: 1px solid var(--border-glass);
}

.timeline-item {
  position: relative;
  padding-left: 1.25rem;
}

.timeline-dot {
  position: absolute;
  left: -0.98rem;
  top: 0.35rem;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-indigo));
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2);
}

.timeline-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
}

.timeline-period {
  font-size: 0.75rem;
  color: var(--accent-cyan);
}

.timeline-type {
  font-size: 0.74rem;
  color: var(--text-muted);
}

.timeline-role {
  font-size: 1.04rem;
  font-weight: 600;
  margin: 0.25rem 0 0.35rem;
}

.company-accent {
  color: var(--text-secondary);
  font-weight: 500;
}

.timeline-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 0.65rem;
}

.exp-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.tag-pill {
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  font-size: 0.73rem;
  color: var(--text-secondary);
  background: rgba(148, 163, 184, 0.1);
  border: 1px solid var(--border-glass);
}

/* Interests */
.interests-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.interest-chip {
  padding: 0.5rem 0.9rem;
  border-radius: 12px;
  font-size: 0.86rem;
  font-weight: 500;
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.08);
}

@media (max-width: 900px) {
  .intro-grid,
  .skills-grid,
  .bottom-grid {
    grid-template-columns: 1fr;
  }
}
</style>
