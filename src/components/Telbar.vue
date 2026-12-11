<template>
  <div class="relative z-40 bg-gradient-to-r from-sky-800 via-sky-700 to-cyan-700 text-white">
    <div class="container-page flex min-h-[38px] flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5 text-[12px] sm:text-[13px]">
      <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
        <a
          href="tel:+254780818238"
          class="inline-flex items-center gap-2 font-medium transition hover:text-cyan-200"
        >
          <AppIcon name="phone" class="h-3.5 w-3.5 text-cyan-200" />
          <span>+254 780 818 238</span>
        </a>
        <a
          href="mailto:info@aqualina.co.ke"
          class="inline-flex items-center gap-2 text-cyan-50/90 transition hover:text-cyan-200"
        >
          <AppIcon name="mail" class="h-3.5 w-3.5 text-cyan-200" />
          <span>info@aqualina.co.ke</span>
        </a>
      </div>

      <div class="hidden items-center gap-5 sm:flex">
        <span class="inline-flex items-center gap-1.5 text-cyan-50/90">
          <AppIcon name="clock" class="h-3.5 w-3.5 text-cyan-200" />
          Mon – Sat, 8am – 6pm
        </span>
        <span class="h-3 w-px bg-white/25" aria-hidden="true"></span>
        <a
          href="https://wa.me/254780818238"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-cyan-200"
        >
          <AppIcon name="whatsapp" class="h-3.5 w-3.5" />
          WhatsApp us
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import AppIcon from "./ui/AppIcon.vue";
</script>
