<script setup>
import { Loader2, AlertCircle, RotateCcw } from "lucide-vue-next";
import { useLanguage } from "@/composables/useLanguage";

defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: null,
  },
});

const emit = defineEmits(["retry"]);
const { t } = useLanguage();
</script>

<template>
  <div v-if="loading" class="state-box glass-panel" role="status" aria-live="polite">
    <Loader2 :size="24" class="spin-icon" />
    <span>{{ t("common.loading") }}</span>
  </div>

  <div v-else-if="error" class="state-box state-error glass-panel" role="alert">
    <AlertCircle :size="24" />
    <div class="error-copy">
      <strong>{{ t("common.errorTitle") }}</strong>
      <p>{{ error }}</p>
    </div>
    <button type="button" class="btn-secondary-glass retry-btn" @click="emit('retry')">
      <RotateCcw :size="15" />
      <span>{{ t("common.retry") }}</span>
    </button>
  </div>
</template>

<style scoped>
.state-box {
  border-radius: 22px;
  padding: 2rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  color: var(--text-secondary);
  text-align: center;
}

.state-error {
  border-color: rgba(239, 68, 68, 0.35);
  color: #fca5a5;
}

.error-copy p {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.spin-icon {
  animation: spin 1s linear infinite;
  color: var(--accent-cyan);
}

.retry-btn {
  padding: 0.55rem 1.1rem;
  font-size: 0.85rem;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
