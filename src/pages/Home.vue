<script setup>
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Globe,
  Send,
  GraduationCap,
  Layers,
} from "lucide-vue-next";
import { useTilt3D } from "@/composables/useTilt3D";
import { useLanguage } from "@/composables/useLanguage";
import { useJsonResource } from "@/services/dataService";
import ProjectCard from "@/components/projects/ProjectCard.vue";
import StateFeedback from "@/components/common/StateFeedback.vue";

const { cardStyle, onMouseMove, onMouseLeave } = useTilt3D(10);
const { pick, t } = useLanguage();

const { data: profile, loading: profileLoading, error: profileError, reload: reloadProfile } =
  useJsonResource("profile.json");
const { data: projectsData, loading: projectsLoading, error: projectsError, reload: reloadProjects } =
  useJsonResource("projects.json");
const { data: socialData } = useJsonResource("social-links.json");

const cvFeedback = ref(false);

const featuredProjects = computed(() => {
  const list = projectsData.value?.projects || [];
  const featured = list.filter((p) => p.featured);
  return (featured.length ? featured : list).slice(0, 3);
});

const iconMap = {
  Github,
  Linkedin,
  Globe,
  Send,
  Mail,
};

function handleDownloadCv() {
  if (profile.value?.cvUrl) {
    window.open(profile.value.cvUrl, "_blank", "noopener,noreferrer");
    return;
  }
  cvFeedback.value = true;
  setTimeout(() => {
    cvFeedback.value = false;
  }, 4000);
}
</script>

<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container-portfolio">
        <StateFeedback
          v-if="profileLoading || profileError"
          :loading="profileLoading"
          :error="profileError"
          @retry="reloadProfile"
        />

        <div v-else-if="profile" class="hero-grid">
          <div class="hero-copy">
            <div class="status-pill glass-panel">
              <span class="pulse-dot"></span>
              <span>{{ pick(profile.availability) }}</span>
            </div>

            <h1 class="hero-title">
              {{ pick(profile.headline.start) }}
              <span class="gradient-text">{{ pick(profile.headline.accent) }}</span>
              {{ pick(profile.headline.end) }}
            </h1>

            <p class="hero-description">
              {{ t("home.hiPrefix") }} <strong>{{ pick(profile.name) }}</strong>,
              {{ pick(profile.shortIntro) }}
            </p>
            <p v-if="profile.shortIntroExtra" class="hero-description hero-description-sub">
              {{ pick(profile.shortIntroExtra) }}
            </p>

            <div class="hero-cta">
              <RouterLink to="/projects" class="btn-primary-3d">
                <span>{{ t("home.viewProjects") }}</span>
                <ArrowRight :size="17" />
              </RouterLink>

              <RouterLink to="/contact" class="btn-secondary-glass">
                <Mail :size="16" />
                <span>{{ t("home.contactMe") }}</span>
              </RouterLink>

              <a
                v-if="profile.cvUrl"
                :href="profile.cvUrl"
                download="Chum_Satsya_Web_Developer.pdf"
                class="btn-secondary-glass"
              >
                <Download :size="16" />
                <span>{{ t("home.downloadCv") }}</span>
              </a>

              <button v-else type="button" class="btn-secondary-glass" @click="handleDownloadCv">
                <Download :size="16" />
                <span>{{ t("home.downloadCv") }}</span>
              </button>
            </div>

            <p v-if="cvFeedback" class="cv-note" role="status">
              {{ t("home.cvUnavailable") }}
            </p>

            <!-- Social Links -->
            <div v-if="socialData?.links" class="hero-socials">
              <template v-for="link in socialData.links" :key="link.id">
                <a
                  v-if="link.url"
                  :href="link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="social-pill"
                >
                  <component :is="iconMap[link.icon] || Globe" :size="15" />
                  <span>{{ pick(link.name) }}</span>
                </a>
                <RouterLink v-else to="/contact" class="social-pill">
                  <component :is="iconMap[link.icon] || Globe" :size="15" />
                  <span>{{ pick(link.name) }}</span>
                </RouterLink>
              </template>
            </div>

            <!-- Stats -->
            <div class="hero-stats">
              <div v-for="(stat, idx) in profile.stats" :key="idx" class="stat-item">
                <span class="stat-value font-display">{{ stat.value }}</span>
                <span class="stat-label">{{ pick(stat.label) }}</span>
              </div>
            </div>
          </div>

          <!-- Right Simple 3D Image Showcase Card -->
          <div class="hero-visual">
            <div
              class="portrait-card glass-panel tilt-card"
              :style="cardStyle"
              @mousemove="onMouseMove"
              @mouseleave="onMouseLeave"
            >
              <div class="card-glare"></div>
              <div class="portrait-frame tilt-card-inner">
                <img
                  :src="profile.avatarImage"
                  :alt="`${pick(profile.name)} profile`"
                  class="portrait-img"
                />
              </div>

              <div class="portrait-caption tilt-card-inner">
                <div>
                  <p class="caption-name font-display">{{ pick(profile.name) }}</p>
                  <p class="caption-role">{{ pick(profile.profession) }}</p>
                </div>
                <span class="location-chip">
                  <MapPin :size="13" />
                  {{ pick(profile.location) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Projects Preview -->
    <section class="section-block">
      <div class="container-portfolio">
        <div class="section-head-row">
          <div>
            <span class="section-kicker">
              <Layers :size="14" />
              {{ t("home.featuredKicker") }}
            </span>
            <h2 class="section-title">{{ t("home.featuredTitle") }}</h2>
            <p class="section-subtitle">{{ t("home.featuredSubtitle") }}</p>
          </div>

          <RouterLink to="/projects" class="btn-secondary-glass">
            <span>{{ t("home.exploreAllProjects") }}</span>
            <ArrowRight :size="16" />
          </RouterLink>
        </div>

        <StateFeedback
          v-if="projectsLoading || projectsError"
          :loading="projectsLoading"
          :error="projectsError"
          @retry="reloadProjects"
        />

        <div v-else class="featured-grid">
          <ProjectCard
            v-for="project in featuredProjects"
            :key="project.id"
            :project="project"
          />
        </div>
      </div>
    </section>

    <!-- Quick Education & Training Highlight -->
    <section v-if="profile" class="section-block edu-preview-section">
      <div class="container-portfolio">
        <div class="edu-banner glass-panel">
          <div class="edu-banner-head">
            <div>
              <span class="section-kicker">
                <GraduationCap :size="14" />
                {{ t("home.quickAboutKicker") }}
              </span>
              <h2 class="section-title">{{ t("home.quickAboutTitle") }}</h2>
            </div>

            <RouterLink to="/about" class="btn-primary-3d">
              <span>{{ t("home.readMoreAbout") }}</span>
              <ArrowRight :size="16" />
            </RouterLink>
          </div>

          <div class="edu-cards-row">
            <div v-for="(edu, idx) in profile.education" :key="idx" class="edu-mini-card">
              <span class="edu-period font-mono">{{ pick(edu.period) }}</span>
              <h3 class="edu-degree font-display">{{ pick(edu.degree) }}</h3>
              <p class="edu-inst">{{ pick(edu.institution) }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-section {
  position: relative;
  z-index: 2;
  min-height: 92vh;
  display: flex;
  align-items: center;
  padding: 7.5rem 0 3.5rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.18fr 0.82fr;
  gap: 3.25rem;
  align-items: center;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.42rem 0.95rem;
  border-radius: 999px;
  font-size: 0.82rem;
  color: var(--text-secondary);
  margin-bottom: 1.4rem;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #22c55e;
  box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.2);
}

.hero-title {
  font-size: clamp(2.2rem, 4.7vw, 3.85rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.25rem;
}

.hero-description {
  font-size: 1.03rem;
  color: var(--text-secondary);
  max-width: 560px;
  margin-bottom: 1rem;
}

.hero-description-sub {
  margin-bottom: 1.75rem;
}

.hero-description strong {
  color: var(--text-primary);
  font-weight: 600;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 1.25rem;
}

.cv-note {
  font-size: 0.84rem;
  color: var(--accent-cyan);
  margin-bottom: 1rem;
}

.hero-socials {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-bottom: 2rem;
}

.social-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  padding: 0.4rem 0.82rem;
  border-radius: 999px;
  font-size: 0.82rem;
  color: var(--text-secondary);
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.06);
  transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.social-pill:hover {
  color: var(--text-primary);
  border-color: var(--border-glow);
  transform: translateY(-2px);
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 2.2rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--border-glass);
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Portrait Card */
.hero-visual {
  display: flex;
  justify-content: center;
}

.portrait-card {
  position: relative;
  width: 100%;
  max-width: 390px;
  padding: 1rem;
  border-radius: 28px;
  overflow: hidden;
}

.card-glare {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at var(--glare-x, 50%) var(--glare-y, 50%),
    rgba(255, 255, 255, 0.14),
    transparent 55%
  );
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.portrait-card:hover .card-glare {
  opacity: 1;
}

.portrait-frame {
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 4 / 4.25;
  background: #0f172a;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.portrait-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.portrait-card:hover .portrait-img {
  transform: scale(1.03);
}

.portrait-caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.95rem 0.35rem 0.25rem;
}

.caption-name {
  font-weight: 600;
  font-size: 1rem;
}

.caption-role {
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.location-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.34rem 0.65rem;
  border-radius: 999px;
  font-size: 0.74rem;
  color: var(--accent-cyan);
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.2);
  white-space: nowrap;
}

/* Featured Grid */
.section-head-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2.25rem;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

/* Quick Education Banner */
.edu-preview-section {
  padding-top: 1.5rem;
}

.edu-banner {
  border-radius: 28px;
  padding: 2.2rem;
}

.edu-banner-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem;
  margin-bottom: 1.75rem;
}

.edu-cards-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.edu-mini-card {
  padding: 1.25rem;
  border-radius: 18px;
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.06);
}

.edu-period {
  font-size: 0.75rem;
  color: var(--accent-cyan);
}

.edu-degree {
  font-size: 1.08rem;
  font-weight: 600;
  margin: 0.35rem 0 0.25rem;
}

.edu-inst {
  font-size: 0.88rem;
  color: var(--text-secondary);
}

@media (max-width: 980px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    text-align: center;
  }
  .hero-description {
    margin-left: auto;
    margin-right: auto;
  }
  .hero-cta,
  .hero-socials,
  .hero-stats {
    justify-content: center;
  }
  .featured-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .featured-grid,
  .edu-cards-row {
    grid-template-columns: 1fr;
  }
  .edu-banner {
    padding: 1.5rem;
  }
}
</style>
