<template>
  <section ref="statsSection" class="relative overflow-hidden bg-cyan-950 py-16 sm:py-20">
    <div
      class="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_50%_-20%,rgba(14,165,233,0.28),transparent_65%)]"
      aria-hidden="true"
    ></div>

    <div class="container-page relative">
      <div class="flex flex-col items-center justify-between gap-6 lg:flex-row lg:items-end">
        <div class="max-w-xl text-center lg:text-left">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100 backdrop-blur-md"
          >
            <AppIcon name="droplet" class="h-3.5 w-3.5 text-cyan-300" />
            Aqualina at a glance
          </span>
          <h2 class="mt-4 font-heading text-3xl font-bold text-white sm:text-4xl">
            Trusted for the water that keeps life flowing
          </h2>
        </div>
        <p class="max-w-md text-center text-sm leading-relaxed text-cyan-100/70 lg:text-left">
          From first deliveries to long-standing office partnerships, our growth is built on
          consistency, care and water you can rely on.
        </p>
      </div>

      <div class="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        <div
          v-for="(stat, index) in stats"
          :key="stat.label"
          class="glass-dark rounded-3xl p-5 text-center transition-all duration-700 ease-out sm:p-6"
          :class="{
            'translate-y-0 opacity-100': visible,
            'translate-y-5 opacity-0': !visible,
          }"
          :style="{ transitionDelay: `${index * 90}ms` }"
        >
          <div
            class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/30 to-cyan-300/20 text-cyan-200 ring-1 ring-white/15"
          >
            <AppIcon :name="stat.icon" class="h-6 w-6" />
          </div>
          <h3 class="mt-4 font-heading text-3xl font-bold tabular-nums text-white sm:text-4xl">
            <span aria-hidden="true">{{ formatNumber(stat.current) }}+</span>
            <span class="sr-only">{{ formatNumber(stat.target) }}+</span>
          </h3>
          <p class="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-cyan-100/65 sm:text-[13px]">
            {{ stat.label }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import AppIcon from "./ui/AppIcon.vue";

const statsSection = ref(null);
const visible = ref(false);
const hasAnimated = ref(false);
const stats = ref([
  { label: "Happy Customers", target: 1200, current: 0, icon: "users" },
  { label: "Referrals", target: 850, current: 0, icon: "refresh" },
  { label: "Orders", target: 3200, current: 0, icon: "package" },
  { label: "Deliveries", target: 3000, current: 0, icon: "truck" },
]);

const numberFormatter = new Intl.NumberFormat("en-KE");
const formatNumber = (value) => numberFormatter.format(value);

let observer;
let frame;

function animateCount() {
  const duration = 1500;
  const start = performance.now();

  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    stats.value.forEach((stat) => {
      stat.current = Math.round(stat.target * eased);
    });

    if (progress < 1) {
      frame = requestAnimationFrame(step);
    }
  };

  frame = requestAnimationFrame(step);
}

onMounted(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    stats.value.forEach((stat) => {
      stat.current = stat.target;
    });
    visible.value = true;
    return;
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !hasAnimated.value) {
        hasAnimated.value = true;
        visible.value = true;
        animateCount();
        observer.disconnect();
      }
    },
    { threshold: 0.3 }
  );

  if (statsSection.value) observer.observe(statsSection.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  if (frame) cancelAnimationFrame(frame);
});
</script>
