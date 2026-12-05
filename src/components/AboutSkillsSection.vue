<script setup>
import { Cpu, Briefcase } from "lucide-vue-next";

defineProps({
  skills: {
    type: Array,
    required: true,
  },
  experience: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <section id="about" class="section-block">
    <div class="container-portfolio about-grid">
      <!-- Skills Column -->
      <div class="glass-panel panel-box">
        <span class="section-kicker">
          <Cpu :size="14" />
          Capabilities
        </span>
        <h2 class="panel-heading font-display">Stack & 3D Craft</h2>
        <p class="panel-copy">
          I keep interfaces light and intentional — combining responsive Vue architecture with
          GPU-friendly 3D scenes and clean typography.
        </p>

        <div class="skill-groups">
          <div v-for="group in skills" :key="group.group" class="skill-group">
            <h3 class="group-title font-mono">{{ group.group }}</h3>
            <div class="skill-pills">
              <span v-for="item in group.items" :key="item" class="skill-pill">
                {{ item }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Experience Column -->
      <div class="glass-panel panel-box">
        <span class="section-kicker">
          <Briefcase :size="14" />
          Journey
        </span>
        <h2 class="panel-heading font-display">Recent Experience</h2>

        <div class="timeline">
          <div v-for="role in experience" :key="role.period" class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
              <span class="timeline-period font-mono">{{ role.period }}</span>
              <h3 class="timeline-role font-display">
                {{ role.role }} <span class="company-accent">@ {{ role.company }}</span>
              </h3>
              <p class="timeline-desc">{{ role.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
}

.panel-box {
  border-radius: 26px;
  padding: 2rem;
}

.panel-heading {
  font-size: 1.65rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.panel-copy {
  color: var(--text-secondary);
  margin-bottom: 1.75rem;
  font-size: 0.96rem;
}

.skill-groups {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.group-title {
  font-size: 0.76rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  margin-bottom: 0.65rem;
}

.skill-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-pill {
  padding: 0.42rem 0.85rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 500;
  background: rgba(148, 163, 184, 0.09);
  border: 1px solid var(--border-glass);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.skill-pill:hover {
  transform: translateY(-2px);
  border-color: var(--border-glow);
}

/* Timeline */
.timeline {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-top: 1.25rem;
  padding-left: 0.6rem;
  border-left: 1px solid var(--border-glass);
}

.timeline-item {
  position: relative;
  padding-left: 1.25rem;
}

.timeline-dot {
  position: absolute;
  left: -0.92rem;
  top: 0.35rem;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--accent-cyan), var(--accent-indigo));
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2);
}

.timeline-period {
  font-size: 0.75rem;
  color: var(--accent-cyan);
}

.timeline-role {
  font-size: 1.06rem;
  font-weight: 600;
  margin: 0.2rem 0 0.35rem;
}

.company-accent {
  color: var(--text-secondary);
  font-weight: 500;
}

.timeline-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

@media (max-width: 860px) {
  .about-grid {
    grid-template-columns: 1fr;
  }
}
</style>
