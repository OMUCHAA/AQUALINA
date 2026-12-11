<template>
  <PageHero
    eyebrow="Contact Aqualina"
    title="Let's talk about your water"
    subtitle="Questions, quotes, repeat deliveries or dispenser support — our team is ready to help."
    label="Contact Us"
    image="/page-hero-aqua.webp"
    image-avif="/page-hero-aqua.avif"
  />

  <section class="section-pad bg-white">
    <div class="container-page">
      <SectionHeading
        eyebrow="Get in touch"
        title="We are always ready to serve you"
        lead="Reach us by phone, email or WhatsApp, or send a message using the form. We will get back to you with clear next steps."
        v-reveal
      />

      <div class="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <!-- Contact details -->
        <div class="space-y-5">
          <div class="grid gap-4 sm:grid-cols-2">
            <article
              v-for="(card, index) in contactCards"
              :key="card.title"
              v-reveal="index * 60"
              class="card-glass card-hover p-5"
            >
              <div
                class="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-500/20"
              >
                <AppIcon :name="card.icon" class="h-5 w-5" />
              </div>
              <h3 class="mt-4 font-heading text-base font-semibold text-cyan-950">
                {{ card.title }}
              </h3>
              <div class="mt-1.5 space-y-1 text-sm leading-relaxed text-slate-600">
                <p v-for="line in card.lines" :key="line.text">
                  <a
                    v-if="line.href"
                    :href="line.href"
                    :target="line.external ? '_blank' : undefined"
                    :rel="line.external ? 'noopener noreferrer' : undefined"
                    class="transition hover:text-sky-700"
                  >
                    {{ line.text }}
                  </a>
                  <span v-else>{{ line.text }}</span>
                </p>
              </div>
            </article>
          </div>

          <div v-reveal="120" class="rounded-3xl bg-cyan-950 p-6 text-white shadow-xl shadow-cyan-950/20">
            <div class="flex items-start gap-4">
              <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                <AppIcon name="map" class="h-6 w-6" />
              </span>
              <div>
                <h3 class="font-heading text-lg font-semibold text-white">Serving Nairobi and beyond</h3>
                <p class="mt-2 text-sm leading-relaxed text-cyan-100/75">
                  We deliver purified drinking water across Nairobi and surrounding areas. Share
                  your location and we will confirm delivery availability for your area.
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nairobi%2C+Kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white"
                >
                  Open Nairobi on Google Maps
                  <AppIcon name="arrow-right" class="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div class="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 text-sm leading-relaxed text-cyan-900">
            <p class="font-medium text-cyan-950">Looking for a quick answer?</p>
            <p class="mt-1 text-slate-600">
              Delivery areas, bottle sizes, dispenser servicing and ordering questions are covered
              in our
              <RouterLink to="/faqs" class="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-800">
                frequently asked questions
              </RouterLink>.
            </p>
          </div>
        </div>

        <!-- Contact form -->
        <div v-reveal="80" class="glass rounded-[2rem] p-6 sm:p-8">
          <h2 class="font-heading text-2xl font-bold text-cyan-950">Send us a message</h2>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">
            Choose WhatsApp or email when you are ready. Your message is prepared for you — no
            details are stored on this website.
          </p>

          <form ref="formRef" class="mt-6 grid gap-5 sm:grid-cols-2" @submit.prevent="sendVia('whatsapp')">
            <div>
              <label for="contact-name" class="field-label">Full name <span class="text-sky-600">*</span></label>
              <input
                id="contact-name"
                v-model.trim="form.name"
                type="text"
                name="name"
                autocomplete="name"
                required
                placeholder="Your name"
                class="field-input"
              />
            </div>

            <div>
              <label for="contact-phone" class="field-label">Phone <span class="text-slate-400">(optional)</span></label>
              <input
                id="contact-phone"
                v-model.trim="form.phone"
                type="tel"
                name="phone"
                autocomplete="tel"
                inputmode="tel"
                placeholder="+254 7XX XXX XXX"
                class="field-input"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="contact-email" class="field-label">Email address <span class="text-sky-600">*</span></label>
              <input
                id="contact-email"
                v-model.trim="form.email"
                type="email"
                name="email"
                autocomplete="email"
                required
                placeholder="you@example.com"
                class="field-input"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="contact-subject" class="field-label">How can we help? <span class="text-sky-600">*</span></label>
              <select id="contact-subject" v-model="form.subject" name="subject" required class="field-select">
                <option v-for="subject in subjects" :key="subject" :value="subject">
                  {{ subject }}
                </option>
              </select>
            </div>

            <div class="sm:col-span-2">
              <label for="contact-message" class="field-label">Message <span class="text-sky-600">*</span></label>
              <textarea
                id="contact-message"
                v-model.trim="form.message"
                name="message"
                rows="5"
                required
                placeholder="Tell us about your order, location or question..."
                class="field-textarea"
              ></textarea>
            </div>

            <div class="sm:col-span-2 flex flex-col gap-3 border-t border-sky-100 pt-5 sm:flex-row">
              <button type="submit" class="btn-primary flex-1">
                Send on WhatsApp
                <AppIcon name="whatsapp" class="h-4 w-4" />
              </button>
              <button type="button" class="btn-secondary flex-1" @click="sendVia('email')">
                Send by email
                <AppIcon name="mail" class="h-4 w-4" />
              </button>
            </div>
          </form>

          <div v-if="status" class="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900" role="status" aria-live="polite">
            <p class="font-medium">{{ status }}</p>
            <p v-if="fallbackLink" class="mt-1 break-all text-emerald-800/80">
              If it did not open,
              <a :href="fallbackLink" target="_blank" rel="noopener noreferrer" class="font-semibold underline underline-offset-2">
                use this link
              </a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Need water today?"
    title="Order bottled water or refills in a few steps"
    text="Send us your requirements and our team will confirm availability, pricing and delivery for your area."
    primary-label="Order water"
  />
</template>

<script setup>
import { reactive, ref } from "vue";
import PageHero from "../ui/PageHero.vue";
import SectionHeading from "../ui/SectionHeading.vue";
import CtaBand from "../ui/CtaBand.vue";
import AppIcon from "../ui/AppIcon.vue";

const formRef = ref(null);
const status = ref("");
const fallbackLink = ref("");

const subjects = [
  "General enquiry",
  "Place a water order",
  "Bulk water supply",
  "Dispenser servicing",
  "Delivery question",
  "Feedback",
];

const form = reactive({
  name: "",
  phone: "",
  email: "",
  subject: subjects[0],
  message: "",
});

const contactCards = [
  {
    title: "Our location",
    icon: "map",
    lines: [{ text: "Nairobi, Kenya" }, { text: "Serving clients across Kenya" }],
  },
  {
    title: "Call us",
    icon: "phone",
    lines: [
      { text: "+254 780 818 238", href: "tel:+254780818238" },
      {
        text: "Chat on WhatsApp",
        href: "https://wa.me/254780818238",
        external: true,
      },
    ],
  },
  {
    title: "Email us",
    icon: "mail",
    lines: [
      { text: "info@aqualina.co.ke", href: "mailto:info@aqualina.co.ke" },
      { text: "support@aqualina.co.ke", href: "mailto:support@aqualina.co.ke" },
    ],
  },
  {
    title: "Working hours",
    icon: "clock",
    lines: [{ text: "Mon – Sat: 8:00am – 6:00pm" }, { text: "Sunday: Closed" }],
  },
];

function buildMessage() {
  return [
    "Hello Aqualina,",
    "",
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.phone ? `Phone: ${form.phone}` : null,
    `Subject: ${form.subject}`,
    "",
    form.message,
  ]
    .filter(Boolean)
    .join("\n");
}

function sendVia(channel) {
  if (!formRef.value?.reportValidity()) return;

  const message = buildMessage();

  if (channel === "email") {
    const subject = encodeURIComponent(`Website enquiry: ${form.subject}`);
    const body = encodeURIComponent(message);
    fallbackLink.value = `mailto:info@aqualina.co.ke?subject=${subject}&body=${body}`;
    status.value = "Opening your email app with the message ready to send.";
    window.location.href = fallbackLink.value;
    return;
  }

  fallbackLink.value = `https://wa.me/254780818238?text=${encodeURIComponent(message)}`;
  status.value = "Opening WhatsApp with your message ready to send.";
  window.open(fallbackLink.value, "_blank", "noopener,noreferrer");
}
</script>
