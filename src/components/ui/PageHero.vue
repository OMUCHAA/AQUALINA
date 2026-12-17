<template>
  <section class="relative isolate overflow-hidden bg-cyan-950">
    <picture>
      <source v-if="imageAvif" :srcset="imageAvif" type="image/avif" />
      <img
        v-image-load.quiet
        :src="image"
        alt=""
        class="absolute inset-0 h-full w-full object-cover object-center"
        :width="imageWidth"
        :height="imageHeight"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        aria-hidden="true"
      />
    </picture>
    <div
      class="absolute inset-0 bg-gradient-to-r from-cyan-950/95 via-sky-900/85 to-sky-800/55"
      aria-hidden="true"
    ></div>
    <div
      class="absolute inset-0 bg-[radial-gradient(60rem_30rem_at_80%_0%,rgba(34,211,238,0.18),transparent_65%)]"
      aria-hidden="true"
    ></div>

    <div class="container-page relative flex min-h-[320px] flex-col justify-center py-14 sm:min-h-[360px] sm:py-16 lg:min-h-[400px]">
      <nav aria-label="Breadcrumb" class="mb-5">
        <ol class="flex flex-wrap items-center gap-2 text-xs font-medium text-cyan-100/70">
          <li>
            <RouterLink to="/" class="transition hover:text-white">Home</RouterLink>
          </li>
          <li aria-hidden="true" class="text-cyan-200/40">/</li>
          <li v-if="parentLabel" class="flex items-center gap-2">
            <RouterLink :to="parentTo" class="transition hover:text-white">
              {{ parentLabel }}
            </RouterLink>
            <span aria-hidden="true" class="text-cyan-200/40">/</span>
          </li>
          <li>
            <span aria-current="page" class="text-cyan-50">{{ label }}</span>
          </li>
        </ol>
      </nav>

      <span
        v-if="eyebrow"
        class="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100 backdrop-blur-md"
      >
        <AppIcon name="droplet" class="h-3.5 w-3.5 text-cyan-300" />
        {{ eyebrow }}
      </span>

      <h1
        class="mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
      >
        {{ title }}
      </h1>

      <p v-if="subtitle" class="mt-4 max-w-2xl text-sm leading-relaxed text-cyan-50/85 sm:text-base">
        {{ subtitle }}
      </p>

      <slot />
    </div>

    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#f8fbff]/20 to-transparent"
      aria-hidden="true"
    ></div>
  </section>
</template>

<script setup>
import AppIcon from "./AppIcon.vue";

defineProps({
  eyebrow: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    default: "",
  },
  label: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  imageAvif: {
    type: String,
    default: "",
  },
  imageWidth: {
    type: [Number, String],
    default: 1280,
  },
  imageHeight: {
    type: [Number, String],
    default: 797,
  },
  parentLabel: {
    type: String,
    default: "",
  },
  parentTo: {
    type: String,
    default: "/",
  },
});
</script>
