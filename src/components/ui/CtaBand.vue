<template>
  <section class="container-page py-14 sm:py-16 lg:py-20">
    <div
      v-reveal
      class="relative isolate overflow-hidden rounded-[2rem] bg-cyan-950 px-6 py-12 shadow-[0_30px_70px_-40px_rgba(2,132,199,0.7)] sm:px-10 sm:py-14 lg:px-16"
    >
      <picture>
        <source srcset="/page-hero-aqua.avif" type="image/avif" />
        <img
          v-image-load.quiet
          src="/page-hero-aqua.webp"
          alt=""
          class="absolute inset-0 h-full w-full object-cover opacity-40"
          width="1280"
          height="797"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
      </picture>
      <div
        class="absolute inset-0 bg-gradient-to-r from-cyan-950 via-cyan-950/90 to-sky-900/60"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"
        aria-hidden="true"
      ></div>

      <div class="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div class="max-w-2xl">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100 backdrop-blur-md"
          >
            <AppIcon name="droplet" class="h-3.5 w-3.5 text-cyan-300" />
            {{ eyebrow }}
          </span>
          <h2 class="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
            {{ title }}
          </h2>
          <p class="mt-3 max-w-xl text-sm leading-relaxed text-cyan-50/80 sm:text-base">
            {{ text }}
          </p>
        </div>

        <div class="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
          <RouterLink :to="primaryTo" class="btn-white whitespace-nowrap">
            {{ primaryLabel }}
            <AppIcon name="arrow-right" class="h-4 w-4" />
          </RouterLink>
          <a href="tel:+254780818238" class="btn-ghost whitespace-nowrap border border-white/25 bg-white/10 backdrop-blur-md hover:bg-white/20">
            <AppIcon name="phone" class="h-4 w-4" />
            +254 780 818 238
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AppIcon from "./AppIcon.vue";

defineProps({
  eyebrow: {
    type: String,
    default: "Let's hydrate",
  },
  title: {
    type: String,
    default: "Ready for fresher, safer water?",
  },
  text: {
    type: String,
    default:
      "Whether you need a one-off delivery, scheduled office supply or help choosing a dispenser, our team is ready to assist.",
  },
  primaryTo: {
    type: String,
    default: "/order",
  },
  primaryLabel: {
    type: String,
    default: "Order water",
  },
});
</script>
