<script setup>
import { ArrowRight, Sparkles, MapPin } from "lucide-vue-next";
import { useTilt3D } from "@/composables/useTilt3D";

defineProps({
  profile: {
    type: Object,
    required: true,
  },
});

const { cardStyle, onMouseMove, onMouseLeave } = useTilt3D(10);
</script>

<template>
  <section id="home" class="hero-section">
    <div class="container-portfolio hero-grid">
      <!-- Left Content -->
      <div class="hero-copy">
        <div class="status-pill glass-panel">
          <span class="pulse-dot"></span>
          <span>{{ profile.availability }}</span>
        </div>

        <h1 class="hero-title">
          {{ profile.headlineStart }}
          <span class="gradient-text">{{ profile.headlineAccent }}</span>
          {{ profile.headlineEnd }}
        </h1>

        <p class="hero-description">
          Hi, I'm <strong>{{ profile.name }}</strong> — {{ profile.role }}. {{ profile.bio }}
        </p>

        <div class="hero-cta">
          <a href="#work" class="btn-primary-3d">
            <span>View Selected Work</span>
            <ArrowRight :size="17" />
          </a>
          <a href="#contact" class="btn-secondary-glass">
            <Sparkles :size="16" />
            <span>Get in Touch</span>
          </a>
        </div>

        <div class="hero-stats">
          <div v-for="stat in profile.stats" :key="stat.label" class="stat-item">
            <span class="stat-value font-display">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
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
              :alt="`${profile.name} minimalist 3D portrait`"
              class="portrait-img"
            />
          </div>

          <div class="portrait-caption tilt-card-inner">
            <div>
              <p class="caption-name font-display">{{ profile.name }}</p>
              <p class="caption-role">{{ profile.role }}</p>
            </div>
            <span class="location-chip">
              <MapPin :size="13" />
              {{ profile.location }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  z-index: 2;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 7.5rem 0 4.5rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 3.5rem;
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
  margin-bottom: 1.5rem;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: #22c55e;
  box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.2);
}

.hero-title {
  font-size: clamp(2.5rem, 5.2vw, 4.15rem);
  font-weight: 700;
  line-height: 1.07;
  margin-bottom: 1.35rem;
}

.hero-description {
  font-size: 1.06rem;
  color: var(--text-secondary);
  max-width: 540px;
  margin-bottom: 2rem;
}

.hero-description strong {
  color: var(--text-primary);
  font-weight: 600;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
  margin-bottom: 2.75rem;
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 2.25rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-glass);
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-label {
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Portrait 3D Card */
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
  aspect-ratio: 4 / 4.3;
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
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.location-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  font-size: 0.75rem;
  color: var(--accent-cyan);
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.2);
  white-space: nowrap;
}

@media (max-width: 960px) {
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
  .hero-stats {
    justify-content: center;
  }
}
</style>
