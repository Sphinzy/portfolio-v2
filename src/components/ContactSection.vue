
<script setup>
import { ref } from "vue";
import emailjs from "@emailjs/browser";
import {
  Mail, Copy, Check, Send, Github,
  Linkedin, Globe
} from "lucide-vue-next";

const props = defineProps({
  profile: {
    type: Object,
    required: true,
  },
});

const copied = ref(false);
const sent = ref(false);
const isSending = ref(false);
const errorMessage = ref("");

const form = ref({
  name: "",
  email: "",
  message: "",
});

const iconMap = {
  Github,
  Linkedin,
  Globe,
  Mail,
};

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(props.profile.email);
    copied.value = true;

    setTimeout(() => {
      copied.value = false;
    }, 2200);
  } catch {
    copied.value = false;
  }
}

async function submitForm() {
  if (isSending.value) return;

  errorMessage.value = "";
  sent.value = false;

  if (
    !form.value.name.trim() ||
    !form.value.email.trim() ||
    !form.value.message.trim()
  ) {
    errorMessage.value = "Please complete all fields.";
    return;
  }

  isSending.value = true;

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        from_name: form.value.name,
        from_email: form.value.email,
        message: form.value.message,
        to_email: props.profile.email,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    sent.value = true;

    form.value = {
      name: "",
      email: "",
      message: "",
    };

  } catch (error) {
    console.error("Email sending failed:", error);
    errorMessage.value =
      "Unable to send your message. Please try again.";
  } finally {
    isSending.value = false;
  }
}
</script>


<template>
  <section id="contact" class="section-block">
    <div class="container-portfolio">
      <div class="contact-shell glass-panel">
        <div class="contact-info">
          <span class="section-kicker">
            <Mail :size="14" />
            Contact
          </span>
          <h2 class="section-title">Let's build something memorable.</h2>
          <p class="contact-copy">
            Have an idea for a modern 3D web experience, product launch, or portfolio? Send a quick
            note or copy my email directly.
          </p>

          <button type="button" class="email-copy-box" @click="copyEmail">
            <span class="font-mono">{{ profile.email }}</span>
            <span class="copy-badge">
              <Check v-if="copied" :size="15" />
              <Copy v-else :size="15" />
              {{ copied ? "Copied" : "Copy" }}
            </span>
          </button>

          <div class="socials-row">
            <a
              v-for="social in profile.socials"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="social-chip"
            >
              <component :is="iconMap[social.icon] || Globe" :size="16" />
              <span>{{ social.name }}</span>
            </a>
          </div>
        </div>

        <form class="contact-form" @submit.prevent="submitForm">
          <div class="field-group">
            <label for="contact-name" class="field-label">Your Name</label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              required
              placeholder="Jane Doe"
              class="field-input"
            />
          </div>

          <div class="field-group">
            <label for="contact-email" class="field-label">Email Address</label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              required
              placeholder="jane@studio.com"
              class="field-input"
            />
          </div>

          <button
            type="submit"
            class="btn-primary-3d submit-btn"
            :disabled="isSending"
          >
            <Send :size="16" />
            <span>
              {{
                isSending
                  ? "Sending..."
                  : sent
                    ? "Message Sent!"
                    : "Send Message"
              }}
            </span>
          </button>

          <p v-if="sent" class="sent-note" role="status">
            Thanks for reaching out! Your message has been
            successfully sent to my inbox.
          </p>

          <p v-if="errorMessage" class="error-note" role="alert">
            {{ errorMessage }}
          </p>


          <p v-if="sent" class="sent-note" role="status">
            Thanks for reaching out! Your message has been queued.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-shell {
  border-radius: 30px;
  padding: 2.5rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: start;
}

.contact-copy {
  color: var(--text-secondary);
  margin-bottom: 1.75rem;
  max-width: 440px;
}

.email-copy-box {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  max-width: 390px;
  padding: 0.78rem 1rem;
  border-radius: 16px;
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.08);
  color: var(--text-primary);
  cursor: pointer;
  margin-bottom: 1.5rem;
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
}

.socials-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.social-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  font-size: 0.85rem;
  color: var(--text-secondary);
  border: 1px solid var(--border-glass);
  background: rgba(148, 163, 184, 0.06);
  transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.social-chip:hover {
  color: var(--text-primary);
  border-color: var(--border-glow);
  transform: translateY(-2px);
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
  gap: 0.4rem;
}

.field-label {
  font-size: 0.82rem;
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
  min-height: 110px;
}

.submit-btn {
  margin-top: 0.35rem;
  width: fit-content;
}

.sent-note {
  font-size: 0.88rem;
  color: #22c55e;
}

@media (max-width: 860px) {
  .contact-shell {
    grid-template-columns: 1fr;
    padding: 1.75rem;
  }
}
</style>
