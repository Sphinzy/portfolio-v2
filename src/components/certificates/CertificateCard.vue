<script setup>
import { Award, Calendar, Building2, Eye } from "lucide-vue-next";
import { useTilt3D } from "@/composables/useTilt3D";
import { useLanguage } from "@/composables/useLanguage";

defineProps({
  certificate: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["view"]);
const { cardStyle, onMouseMove, onMouseLeave } = useTilt3D(7);
const { pick, t } = useLanguage();
</script>

<template>
  <article
    class="cert-card glass-panel tilt-card"
    :style="cardStyle"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
  >
    <div class="card-glare"></div>

    <div
      class="cert-thumb-wrap tilt-card-inner"
      role="button"
      tabindex="0"
      :aria-label="`${t('certificates.viewCertificate')}: ${pick(certificate.title)}`"
      @click="emit('view', certificate)"
      @keydown.enter="emit('view', certificate)"
    >
      <img
        :src="certificate.image"
        :alt="pick(certificate.title)"
        class="cert-thumb"
        loading="lazy"
      />
    </div>

    <div class="cert-body tilt-card-inner">
      <div class="cert-meta">
        <span class="cert-org">
          <Building2 :size="14" />
          {{ pick(certificate.organization) }}
        </span>
        <span class="cert-date font-mono">
          <Calendar :size="13" />
          {{ certificate.date }}
        </span>
      </div>

      <h3 class="cert-title font-display">
        <Award :size="18" class="title-icon" />
        <span>{{ pick(certificate.title) }}</span>
      </h3>

      <p class="cert-desc">{{ pick(certificate.description) }}</p>

      <button
        type="button"
        class="btn-secondary-glass view-cert-btn"
        @click="emit('view', certificate)"
      >
        <Eye :size="15" />
        <span>{{ t("certificates.viewCertificate") }}</span>
      </button>
    </div>
  </article>
</template>

<style scoped>
.cert-card {
  position: relative;
  border-radius: 24px;
  padding: 0.95rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cert-card:hover {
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

.cert-card:hover .card-glare {
  opacity: 1;
}

.cert-thumb-wrap {
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 16 / 11;
  background: #0b1120;
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
}

.cert-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.cert-card:hover .cert-thumb {
  transform: scale(1.03);
}

.cert-body {
  padding: 0 0.35rem 0.35rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.cert-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
  font-size: 0.78rem;
}

.cert-org {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--accent-cyan);
  font-weight: 500;
}

.cert-date {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--text-muted);
}

.cert-title {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  font-size: 1.08rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.title-icon {
  flex-shrink: 0;
  margin-top: 0.2rem;
  color: var(--accent-indigo);
}

.cert-desc {
  font-size: 0.88rem;
  color: var(--text-secondary);
  margin-bottom: 1.15rem;
  flex: 1;
}

.view-cert-btn {
  width: 100%;
  padding: 0.65rem 1.1rem;
  font-size: 0.86rem;
}
</style>
