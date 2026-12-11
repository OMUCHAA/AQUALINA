<template>
  <footer class="aqua-mesh-dark relative overflow-hidden text-cyan-100/85">
    <div
      class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
      aria-hidden="true"
    ></div>

    <div class="container-page relative py-14 lg:py-16">
      <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <!-- Brand -->
        <div class="lg:col-span-4">
          <RouterLink
            to="/"
            class="inline-flex rounded-2xl bg-white/95 p-3 shadow-lg shadow-cyan-950/30 transition hover:bg-white"
            aria-label="Aqualina Water home"
          >
            <img
              v-image-load
              src="/aqualina-logo.webp"
              alt="Aqualina purified drinking water"
              width="520"
              height="208"
              class="h-11 w-auto"
              loading="lazy"
              decoding="async"
            />
          </RouterLink>

          <p class="mt-5 max-w-sm text-sm leading-relaxed text-cyan-100/75">
            Pure, safe and refreshing bottled drinking water for homes, offices and
            businesses. Delivering dependable water solutions across Nairobi and beyond.
          </p>

          <div class="mt-6 flex items-center gap-3">
            <a
              href="https://wa.me/254780818238"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Aqualina on WhatsApp"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/20"
            >
              <AppIcon name="whatsapp" class="h-[18px] w-[18px]" />
            </a>
            <a
              href="tel:+254780818238"
              aria-label="Call Aqualina"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/20"
            >
              <AppIcon name="phone" class="h-4 w-4" />
            </a>
            <a
              href="mailto:info@aqualina.co.ke"
              aria-label="Email Aqualina"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/20"
            >
              <AppIcon name="mail" class="h-4 w-4" />
            </a>
          </div>
        </div>

        <!-- Quick links -->
        <nav class="lg:col-span-2" aria-label="Footer quick links">
          <h2 class="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Explore
          </h2>
          <ul class="mt-5 space-y-3 text-sm">
            <li v-for="link in quickLinks" :key="link.to">
              <RouterLink :to="link.to" class="text-cyan-100/75 transition hover:text-white">
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Services -->
        <div class="lg:col-span-3">
          <h2 class="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Our services
          </h2>
          <ul class="mt-5 space-y-3 text-sm">
            <li v-for="service in services" :key="service">
              <RouterLink to="/products" class="text-cyan-100/75 transition hover:text-white">
                {{ service }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="lg:col-span-3">
          <h2 class="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Talk to us
          </h2>
          <ul class="mt-5 space-y-4 text-sm">
            <li>
              <a
                href="tel:+254780818238"
                class="group flex items-start gap-3 transition hover:text-white"
              >
                <span
                  class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-200"
                >
                  <AppIcon name="phone" class="h-4 w-4" />
                </span>
                <span>
                  <span class="block text-[11px] uppercase tracking-wider text-cyan-200/70">Call</span>
                  <span class="font-medium text-white">+254 780 818 238</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href="mailto:info@aqualina.co.ke"
                class="group flex items-start gap-3 transition hover:text-white"
              >
                <span
                  class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-200"
                >
                  <AppIcon name="mail" class="h-4 w-4" />
                </span>
                <span>
                  <span class="block text-[11px] uppercase tracking-wider text-cyan-200/70">Email</span>
                  <span class="font-medium text-white">info@aqualina.co.ke</span>
                </span>
              </a>
            </li>
            <li class="flex items-start gap-3">
              <span
                class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-200"
              >
                <AppIcon name="map" class="h-4 w-4" />
              </span>
              <span>
                <span class="block text-[11px] uppercase tracking-wider text-cyan-200/70">Find us</span>
                <span class="font-medium text-white">Nairobi, Kenya</span>
              </span>
            </li>
            <li class="flex items-start gap-3">
              <span
                class="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-cyan-200"
              >
                <AppIcon name="clock" class="h-4 w-4" />
              </span>
              <span>
                <span class="block text-[11px] uppercase tracking-wider text-cyan-200/70">Hours</span>
                <span class="font-medium text-white">Mon – Sat, 8am – 6pm</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div
        class="container-page flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-cyan-100/60 sm:flex-row sm:text-left"
      >
        <p>© {{ year }} Aqualina Water. All rights reserved.</p>
        <p class="inline-flex items-center gap-1.5">
          <AppIcon name="droplet" class="h-3.5 w-3.5 text-cyan-300" />
          Proudly serving Nairobi and beyond
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import AppIcon from "./ui/AppIcon.vue";

const year = new Date().getFullYear();

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Aqualina", to: "/about" },
  { label: "Products & Services", to: "/products" },
  { label: "Order Water", to: "/order" },
  { label: "FAQs", to: "/faqs" },
  { label: "Blog & Insights", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
];

const services = [
  "Bottled water delivery",
  "Fresh water refills",
  "Water dispensing",
  "Cooler servicing",
  "Bulk water supply",
  "Disposable cups",
];
</script>
