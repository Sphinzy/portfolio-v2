<script setup>
import { onMounted, onUnmounted } from "vue";
import { X, Building2, Calendar } from "lucide-vue-next";
import { useLanguage } from "@/composables/useLanguage";

const props = defineProps({
  certificate: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["close"]);
const { pick, t } = useLanguage();

function onKeyDown(e) {
  if (e.key === "Escape" && props.certificate) {
    emit("close");
  }
}

onMounted(() => window.addEventListener("keydown", onKeyDown));
onUnmounted(() => window.removeEventListener("keydown", onKeyDown));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="certificate"
      class="cert-modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="pick(certificate.title)"
      @click.self="emit('close')"
    >
      <div class="cert-modal-card glass-panel">
        <button
          type="button"
          class="cert-modal-close"
          :aria-label="t('certificates.closeModal')"
          @click="emit('close')"
        >
          <X :size="18" />
        </button>

        <div class="cert-modal-img-wrap">
          <img
            :src="certificate.image"
            :alt="pick(certificate.title)"
            class="cert-modal-img"
          />
        </div>

        <div class="cert-modal-info">
          <div class="cert-modal-meta">
            <span class="meta-item">
              <Building2 :size="15" />
              {{ t("certificates.issuedBy") }}: {{ pick(certificate.organization) }}
            </span>
            <span class="meta-item font-mono">
              <Calendar :size="14" />
              {{ certificate.date }}
            </span>
          </div>
          <h3 class="cert-modal-title font-display">{{ pick(certificate.title) }}</h3>
          <p class="cert-modal-desc">{{ pick(certificate.description) }}</p>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.cert-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(2, 6, 23, 0.78);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.cert-modal-card {
  position: relative;
  width: 100%;
  max-width: 780px;
  max-height: 92vh;
  overflow-y: auto;
  border-radius: 26px;
  padding: 1.25rem;
}

.cert-modal-close {
  position: absolute;
  top: 1.65rem;
  right: 1.65rem;
  z-index: 2;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(7, 11, 20, 0.8);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.cert-modal-img-wrap {
  border-radius: 18px;
  overflow: hidden;
  background: #0b1120;
  margin-bottom: 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.cert-modal-img {
  width: 100%;
  max-height: 60vh;
  object-fit: contain;
}

.cert-modal-info {
  padding: 0.25rem 0.5rem 0.5rem;
}

.cert-modal-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 0.5rem;
  font-size: 0.84rem;
  color: var(--accent-cyan);
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.cert-modal-title {
  font-size: 1.45rem;
  margin-bottom: 0.55rem;
}

.cert-modal-desc {
  color: var(--text-secondary);
}
</style>
