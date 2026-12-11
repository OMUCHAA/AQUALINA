<template>
  <PageHero
    eyebrow="Our range"
    title="Bottled water and services made for everyday life"
    subtitle="Explore purified drinking water, convenient refills and the support services that keep homes and workplaces flowing."
    label="Products & Services"
    image="/page-hero-aqua.webp"
    image-avif="/page-hero-aqua.avif"
  />

  <!-- Products -->
  <section class="section-pad bg-white">
    <div class="container-page">
      <SectionHeading
        eyebrow="Bottled water & refills"
        title="Find the right water for your space"
        lead="Every option is prepared with care and delivered by a team that understands how much reliable water matters."
        v-reveal
      />

      <div class="mt-12 grid gap-6 md:grid-cols-2">
        <ProductCard
          v-for="(product, index) in products"
          :key="product.slug"
          :product="product"
          v-reveal="index * 70"
        />
      </div>
    </div>
  </section>

  <!-- Services -->
  <section class="aqua-mesh section-pad">
    <div class="container-page">
      <SectionHeading
        eyebrow="Support services"
        title="More than a bottle of water"
        lead="From dispensing to servicing and bulk supply, Aqualina helps keep water flowing smoothly in your space."
        v-reveal
      />

      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(service, index) in services"
          :key="service.title"
          v-reveal="index * 80"
          class="card-glass card-hover p-7"
        >
          <div
            class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-500/25"
          >
            <AppIcon :name="service.icon" class="h-6 w-6" />
          </div>
          <h3 class="mt-5 font-heading text-lg font-semibold text-cyan-950">{{ service.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ service.description }}</p>
        </article>
      </div>
    </div>
  </section>

  <!-- Help -->
  <section class="section-pad bg-white">
    <div class="container-page">
      <div class="grid gap-6 lg:grid-cols-3">
        <div v-reveal class="glass rounded-3xl p-7 lg:col-span-2">
          <span class="section-eyebrow">
            <AppIcon name="support" class="h-3.5 w-3.5 text-sky-500" />
            Not sure what you need?
          </span>
          <h2 class="mt-4 font-heading text-2xl font-bold text-cyan-950 sm:text-3xl">
            Tell us how you use water. We will help you choose.
          </h2>
          <p class="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Team size, delivery frequency, storage space and the way you like to dispense water all
            shape the best solution. Our team can recommend a practical mix of bottled water,
            refills and dispenser support — with clear pricing before you commit.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <RouterLink to="/contact" class="btn-primary">
              Ask for a recommendation
              <AppIcon name="arrow-right" class="h-4 w-4" />
            </RouterLink>
            <RouterLink to="/order" class="btn-secondary">Order water</RouterLink>
          </div>
        </div>

        <div v-reveal="80" class="rounded-3xl bg-cyan-950 p-7 text-white shadow-xl shadow-cyan-950/20">
          <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
            <AppIcon name="calendar" class="h-6 w-6" />
          </div>
          <h2 class="mt-5 font-heading text-xl font-semibold text-white">Sizes & availability</h2>
          <p class="mt-2 text-sm leading-relaxed text-cyan-100/75">
            We supply 300ml, 500ml, 1.5-litre and 5-litre bottles, plus 10-litre and 20-litre refill
            containers. Let us confirm current availability for your preferred option.
          </p>
          <a href="tel:+254780818238" class="btn-white mt-6 w-full">
            <AppIcon name="phone" class="h-4 w-4" />
            Call our team
          </a>
        </div>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Ready when you are"
    title="Stock up on water that tastes as fresh as it looks"
    text="Place an order for your home, office or event, and we will take care of the rest."
  />
</template>

<script setup>
import PageHero from "../ui/PageHero.vue";
import SectionHeading from "../ui/SectionHeading.vue";
import ProductCard from "../ui/ProductCard.vue";
import CtaBand from "../ui/CtaBand.vue";
import AppIcon from "../ui/AppIcon.vue";
import { products } from "../../data/products";

const services = [
  {
    title: "Water dispensing",
    description:
      "Bottled and refill-based dispensing options for homes, offices, hotels and events.",
    icon: "droplet",
  },
  {
    title: "Cooler servicing",
    description:
      "Cleaning and maintenance support to keep dispensers hygienic and performing at their best.",
    icon: "wrench",
  },
  {
    title: "Bulk water supply",
    description:
      "Reliable bulk water for offices, institutions and larger events, planned around your schedule.",
    icon: "building",
  },
  {
    title: "Disposable cups",
    description:
      "Hygienic disposable cups for meetings, hospitality and events, supplied alongside your order.",
    icon: "cup",
  },
];
</script>
