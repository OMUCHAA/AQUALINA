<template>
  <section class="relative isolate overflow-hidden bg-cyan-950">
    <picture>
      <source srcset="/page-hero-aqua.avif" type="image/avif" />
      <img
        v-image-load.quiet
        src="/page-hero-aqua.webp"
        alt=""
        class="absolute inset-0 h-full w-full object-cover"
        width="1280"
        height="797"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        aria-hidden="true"
      />
    </picture>
    <div
      class="absolute inset-0 bg-gradient-to-r from-cyan-950/95 via-sky-950/85 to-sky-900/55"
      aria-hidden="true"
    ></div>
    <div
      class="absolute inset-0 bg-[radial-gradient(65rem_32rem_at_20%_20%,rgba(14,165,233,0.22),transparent_62%)]"
      aria-hidden="true"
    ></div>

    <div
      class="container-page relative grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:py-20 xl:py-24"
    >
      <!-- Copy -->
      <div class="relative z-10 text-center lg:text-left">
        <span
          class="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100 shadow-lg shadow-cyan-950/20 backdrop-blur-md"
        >
          <AppIcon name="droplet" class="h-3.5 w-3.5 text-cyan-300" />
          Aqualina · Purified drinking water
        </span>

        <h1
          class="animate-fade-up animation-delay-150 mt-5 font-heading text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]"
        >
          Pure, safe &amp;
          <span
            class="bg-gradient-to-r from-cyan-200 via-sky-200 to-white bg-clip-text text-transparent"
          >
            refreshing
          </span>
          water.
        </h1>

        <p
          class="animate-fade-up animation-delay-300 mx-auto mt-5 max-w-xl text-base leading-relaxed text-cyan-50/85 sm:text-lg lg:mx-0"
        >
          Premium bottled drinking water for homes, offices and businesses — purified,
          sealed and delivered across Nairobi with care.
        </p>

        <div
          class="animate-fade-up animation-delay-450 mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
        >
          <RouterLink to="/products" class="btn-white">
            Explore our products
            <AppIcon name="arrow-right" class="h-4 w-4" />
          </RouterLink>
          <RouterLink
            to="/order"
            class="btn-ghost border border-white/35 bg-white/10 backdrop-blur-md hover:bg-white/20"
          >
            Order water
          </RouterLink>
        </div>

        <ul
          class="animate-fade-up animation-delay-450 mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2.5 text-xs font-medium text-cyan-50/85 sm:text-sm lg:justify-start"
        >
          <li v-for="item in trustPoints" :key="item" class="inline-flex items-center gap-2">
            <span
              class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-200"
            >
              <AppIcon name="check" class="h-3 w-3" />
            </span>
            {{ item }}
          </li>
        </ul>

        <div
          class="animate-fade-up animation-delay-450 mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-left backdrop-blur-md"
        >
          <span
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-cyan-400 text-white shadow-lg shadow-cyan-500/25"
          >
            <AppIcon name="users" class="h-5 w-5" />
          </span>
          <span>
            <span class="block font-heading text-base font-bold text-white">1,200+</span>
            <span class="block text-[11px] uppercase tracking-[0.16em] text-cyan-100/70">
              Happy customers
            </span>
          </span>
        </div>
      </div>

      <!-- Bottle -->
      <div class="relative flex justify-center lg:justify-end">
        <div
          class="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 sm:h-[360px] sm:w-[360px] lg:left-auto lg:right-10 lg:h-[420px] lg:w-[420px] lg:translate-x-0"
          aria-hidden="true"
        ></div>
        <div
          class="pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-3xl sm:h-[280px] sm:w-[280px] lg:left-auto lg:right-16 lg:translate-x-0"
          aria-hidden="true"
        ></div>

        <div class="animate-fade-up animation-delay-300 relative">
          <div class="animate-float-slow">
            <picture>
              <source
                srcset="
                  /hero-bottle-480.avif 480w,
                  /hero-bottle-720.avif 720w,
                  /hero-bottle.avif     900w
                "
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 350px, (min-width: 640px) 290px, 230px"
                type="image/avif"
              />
              <img
                v-image-load.quiet
                src="/hero-bottle.webp"
                alt="Aqualina bottled purified drinking water"
                width="900"
                height="1350"
                class="mx-auto h-auto w-[230px] drop-shadow-[0_35px_55px_rgba(2,20,35,0.55)] sm:w-[290px] lg:w-[350px] xl:w-[400px]"
                loading="eager"
                fetchpriority="high"
                decoding="async"
              />
            </picture>
          </div>

          <div
            class="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/20 bg-cyan-950/60 px-4 py-2 text-[11px] font-medium text-white shadow-lg backdrop-blur-md lg:left-0 lg:translate-x-0"
          >
            <span class="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
              <AppIcon name="check" class="h-3 w-3" />
            </span>
            Purified &amp; sealed
          </div>
        </div>
      </div>
    </div>

    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f8fbff] to-transparent"
      aria-hidden="true"
    ></div>
  </section>
</template>

<script setup>
import AppIcon from "./ui/AppIcon.vue";

const trustPoints = ["Purified & safe", "Fast Nairobi delivery", "Bottles & refills"];
</script>
