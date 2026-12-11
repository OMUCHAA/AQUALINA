<template>
  <Hero />

  <!-- Our story -->
  <section class="section-pad relative overflow-hidden bg-white">
    <div
      class="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl"
      aria-hidden="true"
    ></div>

    <div class="container-page relative">
      <div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <!-- Image -->
        <div v-reveal class="relative order-2 flex justify-center lg:order-1">
          <div
            class="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-sky-100 via-cyan-50 to-white"
            aria-hidden="true"
          ></div>
          <div class="glass relative overflow-hidden rounded-[2rem] p-2.5">
            <img
              v-image-load
              src="../../assets/500ml.webp"
              alt="Aqualina 500ml purified drinking water bottle"
              class="h-auto w-full max-w-[360px] rounded-[1.6rem] object-cover"
              width="800"
              height="1200"
              loading="lazy"
              decoding="async"
            />
            <div
              class="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/85 px-4 py-3 shadow-lg backdrop-blur-md"
            >
              <span
                class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-600 to-cyan-500 text-white"
              >
                <AppIcon name="shield" class="h-5 w-5" />
              </span>
              <span>
                <span class="block font-heading text-sm font-semibold text-cyan-950">
                  Purified drinking water
                </span>
                <span class="block text-[11px] uppercase tracking-[0.14em] text-sky-700">
                  Sealed with care
                </span>
              </span>
            </div>
          </div>
        </div>

        <!-- Copy -->
        <div v-reveal="100" class="order-1 lg:order-2">
          <span class="section-eyebrow">
            <AppIcon name="droplet" class="h-3.5 w-3.5 text-sky-500" />
            Our story
          </span>
          <h2 class="section-title mt-4">
            A simple mission:<br class="hidden sm:block" />
            better water, every day.
          </h2>
          <p class="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Aqualina was founded with one simple mission: to provide safe, clean and refreshing
            drinking water to homes, offices and businesses. From humble beginnings, we have grown
            into a trusted water solutions provider committed to quality and reliability.
          </p>
          <p class="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Through modern purification processes and strict quality control, we ensure that every
            bottle meets the highest standards of purity and taste — so every pour feels as fresh
            as it should.
          </p>

          <ul class="mt-6 grid gap-3 sm:grid-cols-3">
            <li
              v-for="point in storyPoints"
              :key="point"
              class="flex items-center gap-2 text-xs font-medium text-cyan-900 sm:text-sm"
            >
              <span
                class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700"
              >
                <AppIcon name="check" class="h-3.5 w-3.5" />
              </span>
              {{ point }}
            </li>
          </ul>

          <div class="mt-8 flex flex-wrap gap-3">
            <RouterLink to="/about" class="btn-primary">
              Read our full story
              <AppIcon name="arrow-right" class="h-4 w-4" />
            </RouterLink>
            <RouterLink to="/contact" class="btn-secondary">Talk to our team</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>

  <WhyChooseUs />

  <!-- Products -->
  <section class="section-pad bg-white">
    <div class="container-page">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          eyebrow="Products & services"
          title="Water solutions for every space"
          lead="From premium bottled water to convenient refills and bulk supply, choose the option that fits your home, office or event."
          align="left"
          class="max-w-2xl"
          v-reveal
        />
        <RouterLink v-reveal="80" to="/products" class="btn-secondary hidden shrink-0 lg:inline-flex">
          View all products
          <AppIcon name="arrow-right" class="h-4 w-4" />
        </RouterLink>
      </div>

      <div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <ProductCard
          v-for="(product, index) in products"
          :key="product.slug"
          :product="product"
          v-reveal="index * 70"
        />
      </div>

      <div class="mt-8 flex justify-center lg:hidden">
        <RouterLink to="/products" class="btn-secondary">
          View all products & services
          <AppIcon name="arrow-right" class="h-4 w-4" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- How it works -->
  <section class="aqua-mesh section-pad">
    <div class="container-page">
      <SectionHeading
        eyebrow="Ordering made simple"
        title="From selection to your doorstep"
        lead="A straightforward process, backed by a team that keeps you updated along the way."
        v-reveal
      />

      <div class="mt-12 grid gap-5 md:grid-cols-3">
        <article
          v-for="(step, index) in steps"
          :key="step.title"
          v-reveal="index * 90"
          class="card-glass relative p-7"
        >
          <span
            class="font-heading text-5xl font-extrabold text-sky-100"
            aria-hidden="true"
          >
            0{{ index + 1 }}
          </span>
          <div
            class="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-500/20"
          >
            <AppIcon :name="step.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-3 font-heading text-lg font-semibold text-cyan-950">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ step.description }}</p>
        </article>
      </div>

      <div v-reveal="200" class="mt-9 text-center">
        <RouterLink to="/order" class="btn-primary">
          Start your order
          <AppIcon name="arrow-right" class="h-4 w-4" />
        </RouterLink>
      </div>
    </div>
  </section>

  <StatsSection />

  <CtaBand
    eyebrow="Fresh water, ready when you are"
    title="Let's keep your home or office refreshed"
    text="Place an order, ask about delivery in your area, or get help choosing the right bottles and refills for your space."
  />
</template>

<script setup>
import Hero from "../Hero.vue";
import StatsSection from "../StatsSection.vue";
import WhyChooseUs from "../ui/WhyChooseUs.vue";
import SectionHeading from "../ui/SectionHeading.vue";
import ProductCard from "../ui/ProductCard.vue";
import CtaBand from "../ui/CtaBand.vue";
import AppIcon from "../ui/AppIcon.vue";
import { products } from "../../data/products";

const storyPoints = ["Quality first", "Reliable delivery", "Customer care"];

const steps = [
  {
    title: "Choose your water",
    description:
      "Browse bottled water, refills or bulk options, then select the sizes that suit your home, office or event.",
    icon: "droplet",
  },
  {
    title: "Share your details",
    description:
      "Send your order through our simple form or WhatsApp. We will confirm availability, pricing and delivery timing.",
    icon: "calendar",
  },
  {
    title: "We deliver",
    description:
      "Our team prepares your order carefully and delivers it to your doorstep, ready to enjoy.",
    icon: "truck",
  },
];
</script>
