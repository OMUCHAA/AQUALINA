<template>
  <article class="card-glass card-hover group flex h-full flex-col overflow-hidden">
    <div class="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-sky-50 to-cyan-50">
      <img
        v-image-load
        :src="product.image"
        :alt="product.alt"
        class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        loading="lazy"
        decoding="async"
        width="1200"
        height="800"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-cyan-950/25 via-transparent to-transparent"
        aria-hidden="true"
      ></div>
      <span
        class="absolute left-4 top-4 rounded-full border border-white/50 bg-white/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-700 shadow-sm backdrop-blur-md"
      >
        {{ product.badge }}
      </span>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-700">
        {{ product.category }}
      </p>
      <h3 class="mt-2 font-heading text-xl font-semibold leading-snug text-cyan-950">
        {{ product.name }}
      </h3>
      <p class="mt-2.5 text-sm leading-relaxed text-slate-600">
        {{ product.description }}
      </p>

      <ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Available sizes">
        <li
          v-for="size in product.sizes"
          :key="size"
          class="rounded-full border border-sky-100 bg-sky-50/80 px-2.5 py-1 text-[11px] font-medium text-sky-800"
        >
          {{ size }}
        </li>
      </ul>

      <div class="mt-auto flex items-center gap-3 pt-5">
        <RouterLink
          :to="{ path: '/order', query: { product: product.slug } }"
          class="btn-primary !px-5 !py-2.5 text-xs"
        >
          Order now
          <AppIcon name="arrow-right" class="h-4 w-4" />
        </RouterLink>
        <a
          :href="whatsappLink"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Ask about ${product.name} on WhatsApp`"
          class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sky-100 bg-white text-[#128C46] shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50"
        >
          <AppIcon name="whatsapp" class="h-[18px] w-[18px]" />
        </a>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from "vue";
import AppIcon from "./AppIcon.vue";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
});

const whatsappLink = computed(
  () =>
    `https://wa.me/254780818238?text=${encodeURIComponent(
      `Hello Aqualina, I would like to ask about ${props.product.name}.`
    )}`
);
</script>
