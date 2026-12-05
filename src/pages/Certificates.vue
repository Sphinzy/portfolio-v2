<script setup>
import { ref } from "vue";
import { Award } from "lucide-vue-next";
import { useLanguage } from "@/composables/useLanguage";
import { useJsonResource } from "@/services/dataService";
import CertificateCard from "@/components/certificates/CertificateCard.vue";
import CertificateModal from "@/components/certificates/CertificateModal.vue";
import StateFeedback from "@/components/common/StateFeedback.vue";

const { t } = useLanguage();
const { data, loading, error, reload } = useJsonResource("certificates.json");
const selectedCertificate = ref(null);
</script>

<template>
  <section class="page-section">
    <div class="container-portfolio">
      <div class="page-header">
        <span class="section-kicker">
          <Award :size="14" />
          {{ t("certificates.kicker") }}
        </span>
        <h1 class="section-title">{{ t("certificates.title") }}</h1>
        <p class="section-subtitle">{{ t("certificates.subtitle") }}</p>
      </div>

      <StateFeedback
        v-if="loading || error"
        :loading="loading"
        :error="error"
        @retry="reload"
      />

      <div v-else class="certs-grid">
        <CertificateCard
          v-for="cert in data?.certificates || []"
          :key="cert.id"
          :certificate="cert"
          @view="selectedCertificate = $event"
        />
      </div>
    </div>

    <CertificateModal
      :certificate="selectedCertificate"
      @close="selectedCertificate = null"
    />
  </section>
</template>

<style scoped>
.page-header {
  margin-bottom: 2.5rem;
}

.certs-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
}

@media (max-width: 980px) {
  .certs-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .certs-grid {
    grid-template-columns: 1fr;
  }
}
</style>
