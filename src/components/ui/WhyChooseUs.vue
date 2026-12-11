<template>
  <section class="aqua-mesh section-pad relative overflow-hidden">
    <div
      class="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl"
      aria-hidden="true"
    ></div>

    <div class="container-page relative">
      <SectionHeading
        eyebrow="Why Aqualina"
        title="The Aqualina difference"
        lead="We go the extra mile to make sure every bottle and refill arrives clean, fresh and on time."
        v-reveal
      />

      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(feature, index) in features"
          :key="feature.title"
          v-reveal="index * 80"
          class="card-glass card-hover group p-7"
        >
          <div
            class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-500/25 transition-transform duration-300 group-hover:scale-105"
          >
            <AppIcon :name="feature.icon" class="h-6 w-6" />
          </div>
          <h3 class="mt-5 font-heading text-lg font-semibold text-cyan-950">
            {{ feature.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">
            {{ feature.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import SectionHeading from "./SectionHeading.vue";
import AppIcon from "./AppIcon.vue";

const features = [
  {
    title: "Premium quality",
    description:
      "Purified using modern filtration technology for a crisp taste and dependable safety in every bottle.",
    icon: "shield",
  },
  {
    title: "Fast delivery",
    description:
      "Reliable, timely deliveries to homes, offices and businesses across Nairobi and surrounding areas.",
    icon: "truck",
  },
  {
    title: "Excellent support",
    description:
      "A friendly team that is always ready to help with orders, deliveries, dispensers and refills.",
    icon: "support",
  },
  {
    title: "Affordable pricing",
    description:
      "High-quality drinking water at competitive, transparent prices for families and teams of every size.",
    icon: "tag",
  },
];
</script>
