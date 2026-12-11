<template>
  <PageHero
    eyebrow="FAQs"
    title="Answers for fresher, easier water"
    subtitle="Everything you need to know about our water, delivery areas, bottle sizes and dispenser support."
    label="Frequently Asked Questions"
    image="/page-hero-aqua.webp"
    image-avif="/page-hero-aqua.avif"
  />

  <section class="section-pad bg-white">
    <div class="container-page">
      <div class="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="Good to know"
            title="Frequently asked questions"
            lead="Browse the questions we hear most often. If your question is not here, our team is only a message away."
            align="left"
            v-reveal
          />

          <div class="mt-8 space-y-3">
            <div
              v-for="(faq, index) in faqs"
              :key="faq.question"
              v-reveal="index * 40"
              class="glass-soft overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-lg"
            >
              <h3>
                <button
                  :id="`faq-question-${index}`"
                  type="button"
                  class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`faq-answer-${index}`"
                  @click="toggleFaq(index)"
                >
                  <span class="font-heading text-[15px] font-semibold leading-snug text-cyan-950 sm:text-base">
                    {{ faq.question }}
                  </span>
                  <span
                    class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sky-100 bg-white text-sky-700 transition-transform duration-300"
                    :class="activeIndex === index ? 'rotate-180 bg-sky-50' : ''"
                    aria-hidden="true"
                  >
                    <AppIcon name="chevron-down" class="h-4 w-4" />
                  </span>
                </button>
              </h3>

              <div
                :id="`faq-answer-${index}`"
                role="region"
                :aria-labelledby="`faq-question-${index}`"
                :inert="activeIndex !== index"
                class="grid transition-[grid-template-rows] duration-300 ease-out"
                :class="activeIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
              >
                <div class="overflow-hidden">
                  <p class="border-t border-sky-100/80 px-5 pb-5 pt-4 text-sm leading-relaxed text-slate-600 sm:px-6">
                    {{ faq.answer }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Help sidebar -->
        <aside class="lg:pt-2">
          <div v-reveal="80" class="sticky top-28 space-y-5">
            <div class="rounded-3xl bg-cyan-950 p-7 text-white shadow-xl shadow-cyan-950/20">
              <span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                <AppIcon name="support" class="h-6 w-6" />
              </span>
              <h2 class="mt-5 font-heading text-xl font-semibold text-white">
                Still have a question?
              </h2>
              <p class="mt-2 text-sm leading-relaxed text-cyan-100/75">
                Our team can help with delivery availability, bottle sizes, pricing and dispenser
                support. Reach us directly and we will get back to you.
              </p>
              <div class="mt-5 space-y-3">
                <a
                  href="https://wa.me/254780818238"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-white w-full"
                >
                  <AppIcon name="whatsapp" class="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a href="mailto:support@aqualina.co.ke" class="btn-ghost w-full border border-white/25 bg-white/10 hover:bg-white/20">
                  <AppIcon name="mail" class="h-4 w-4" />
                  Email support
                </a>
              </div>
            </div>

            <div class="card-glass p-6">
              <div class="flex items-start gap-3">
                <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                  <AppIcon name="calendar" class="h-5 w-5" />
                </span>
                <div>
                  <h2 class="font-heading text-base font-semibold text-cyan-950">
                    Ready to place an order?
                  </h2>
                  <p class="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Choose your products and send us your delivery details in one simple form.
                  </p>
                  <RouterLink
                    to="/order"
                    class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition hover:text-sky-800"
                  >
                    Go to the order page
                    <AppIcon name="arrow-right" class="h-4 w-4" />
                  </RouterLink>
                </div>
              </div>
            </div>

            <div class="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 text-sm leading-relaxed text-slate-600">
              <p class="font-medium text-cyan-950">Call us directly</p>
              <a
                href="tel:+254780818238"
                class="mt-1 inline-flex items-center gap-2 font-semibold text-sky-700 transition hover:text-sky-800"
              >
                <AppIcon name="phone" class="h-4 w-4" />
                +254 780 818 238
              </a>
              <p class="mt-1 text-xs text-slate-500">Mon – Sat, 8am – 6pm</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="From question to delivery"
    title="Let's get your water sorted"
    text="Send us your order or ask for a quote. We will confirm the details and arrange delivery around you."
  />
</template>

<script setup>
import { ref } from "vue";
import PageHero from "../ui/PageHero.vue";
import SectionHeading from "../ui/SectionHeading.vue";
import CtaBand from "../ui/CtaBand.vue";
import AppIcon from "../ui/AppIcon.vue";
import { faqs } from "../../data/faqs";

const activeIndex = ref(0);

const toggleFaq = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index;
};
</script>
