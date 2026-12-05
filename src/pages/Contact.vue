
<script setup>
import { ref } from "vue";
import emailjs from "@emailjs/browser";
import {
  Mail, Copy, Check, Send, Github,
  Linkedin, Globe, Info
} from "lucide-vue-next";

import { useLanguage } from "@/composables/useLanguage";
import { useJsonResource } from "@/services/dataService";
import StateFeedback from "@/components/common/StateFeedback.vue";

const { pick, t } = useLanguage();

const {
  data: socialData,
  loading,
  error,
  reload
} = useJsonResource("social-links.json");

const copied = ref(false);
const sent = ref(false);
const sending = ref(false);
const sendError = ref("");

const errors = ref({});

const form = ref({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const iconMap = {
  Github,
  Linkedin,
  Globe,
  Send,
  Mail,
};

async function copyEmail() {
  const email = socialData.value?.email?.address;
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
    copied.value = true;

    setTimeout(() => {
      copied.value = false;
    }, 2200);
  } catch {
    copied.value = false;
  }
}

function validate() {
  const nextErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (form.value.name.trim().length < 2) {
    nextErrors.name = t("contact.form.errName");
  }

  if (!emailRegex.test(form.value.email.trim())) {
    nextErrors.email = t("contact.form.errEmail");
  }

  if (!form.value.subject.trim()) {
    nextErrors.subject = t("contact.form.errSubject");
  }

  if (form.value.message.trim().length < 10) {
    nextErrors.message = t("contact.form.errMessage");
  }

  errors.value = nextErrors;

  return Object.keys(nextErrors).length === 0;
}

async function submitForm() {
  if (sending.value || !validate()) return;

  sending.value = true;
  sent.value = false;
  sendError.value = "";

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.value.name.trim(),
        from_email: form.value.email.trim(),
        subject: form.value.subject.trim(),
        message: form.value.message.trim(),
        to_email: socialData.value?.email?.address,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    sent.value = true;

    form.value = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    errors.value = {};

    setTimeout(() => {
      sent.value = false;
    }, 5000);

  } catch (error) {
    console.error("EmailJS error:", error);

    sendError.value =
      "Unable to send your message. Please try again.";
  } finally {
    sending.value = false;
  }
}
</script>


<template>
  <section class="page-section">
    <div class="container-portfolio">
      <div class="page-header">
        <span class="section-kicker">
          <Mail :size="14" />
          {{ t("contact.kicker") }}
        </span>
        <h1 class="section-title">{{ t("contact.title") }}</h1>
        <p class="section-subtitle">{{ t("contact.subtitle") }}</p>
      </div>

      <StateFeedback
        v-if="loading || error"
        :loading="loading"
        :error="error"
        @retry="reload"
      />

      <div v-else-if="socialData" class="contact-shell glass-panel">
        <div class="contact-info">
          <div class="block-label">{{ t("contact.emailLabel") }}</div>
          <button type="button" class="email-copy-box" @click="copyEmail">
            <span class="font-mono">{{ socialData.email.address }}</span>
            <span class="copy-badge">
              <Check v-if="copied" :size="15" />
              <Copy v-else :size="15" />
              {{ copied ? t("contact.copied") : t("contact.copy") }}
            </span>
          </button>

          <p v-if="socialData.email.isPlaceholder" class="placeholder-hint">
            <Info :size="14" />
            <span>{{ t("contact.placeholderNote") }}</span>
          </p>

          <div class="block-label">{{ t("contact.linksHeading") }}</div>
          <div class="socials-grid">
            <template v-for="item in socialData.links" :key="item.id">
              <a
                v-if="item.url"
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                class="social-card"
              >
                <component :is="iconMap[item.icon] || Globe" :size="17" class="social-icon" />
                <div>
                  <span class="social-name">{{ pick(item.name) }}</span>
                  <span class="social-handle font-mono">{{ item.handle }}</span>
                </div>
              </a>

              <div v-else class="social-card social-placeholder">
                <component :is="iconMap[item.icon] || Globe" :size="17" class="social-icon" />
                <div>
                  <span class="social-name">{{ pick(item.name) }}</span>
                  <span class="social-handle font-mono">{{ item.handle }}</span>
                </div>
              </div>
            </template>
          </div>

          <div class="closing-card">
            <p>{{ t("contact.closingMessage") }}</p>
          </div>
        </div>

        <form class="contact-form" novalidate @submit.prevent="submitForm">
          <div class="field-group">
            <label for="contact-name" class="field-label">{{ t("contact.form.name") }}</label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              :placeholder="t('contact.form.namePlaceholder')"
              class="field-input"
            />
            <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
          </div>

          <div class="field-group">
            <label for="contact-email" class="field-label">{{ t("contact.form.email") }}</label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              :placeholder="t('contact.form.emailPlaceholder')"
              class="field-input"
            />
            <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
          </div>



          <div class="field-group">
            <label for="contact-msg" class="field-label">{{ t("contact.form.message") }}</label>
            <textarea
              id="contact-msg"
              v-model="form.message"
              rows="4"
              :placeholder="t('contact.form.messagePlaceholder')"
              class="field-input field-textarea"
            ></textarea>
            <span v-if="errors.message" class="field-error">{{ errors.message }}</span>
          </div>

          
          <button
            type="submit"
            class="btn-primary-3d submit-btn"
            :disabled="sending"
          >
            <Send :size="16" />
            <span>
              {{
                sending
                  ? "Sending..."
                  : sent
                    ? "Message Sent!"
                    : t("contact.form.send")
              }}
            </span>
          </button>

          <p v-if="sent" class="sent-note" role="status">
            {{ t("contact.form.success") }}
          </p>

          <p v-if="sendError" class="field-error" role="alert">
            {{ sendError }}
          </p>

        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.page-header {
  margin-bottom: 2.25rem;
}

.contact-shell {
  border-radius: 30px;
  padding: 2.35rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: start;
}

.block-label {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 0.6rem;
}

.email-copy-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: 16px;
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.08);
  color: var(--text-primary);
  cursor: pointer;
  margin-bottom: 0.65rem;
  transition: border-color 0.2s ease;
}

.email-copy-box:hover {
  border-color: var(--border-glow);
}

.copy-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8rem;
  color: var(--accent-cyan);
  white-space: nowrap;
}

.placeholder-hint {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}

.socials-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.social-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.8rem 0.95rem;
  border-radius: 16px;
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.06);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

a.social-card:hover {
  border-color: var(--border-glow);
  transform: translateY(-2px);
}

.social-placeholder {
  opacity: 0.78;
}

.social-icon {
  color: var(--accent-cyan);
  flex-shrink: 0;
}

.social-name {
  display: block;
  font-size: 0.88rem;
  font-weight: 600;
}

.social-handle {
  display: block;
  font-size: 0.72rem;
  color: var(--text-muted);
  word-break: break-all;
}

.closing-card {
  padding: 1.15rem;
  border-radius: 16px;
  border: 1px solid rgba(99, 102, 241, 0.25);
  background: rgba(99, 102, 241, 0.08);
  color: var(--text-secondary);
  font-size: 0.9rem;
}

/* Form */
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field-label {
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.field-input {
  width: 100%;
  padding: 0.8rem 1rem;
  border-radius: 14px;
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.08);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.94rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.field-input:focus {
  border-color: var(--accent-indigo);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}

.field-textarea {
  resize: vertical;
  min-height: 115px;
}

.field-error {
  font-size: 0.78rem;
  color: #f87171;
}

.submit-btn {
  margin-top: 0.3rem;
  width: fit-content;
}

.sent-note {
  font-size: 0.88rem;
  color: #22c55e;
}

@media (max-width: 900px) {
  .contact-shell {
    grid-template-columns: 1fr;
    padding: 1.65rem;
  }
}

@media (max-width: 520px) {
  .socials-grid {
    grid-template-columns: 1fr;
  }
}
</style>
