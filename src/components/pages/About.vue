<template>
  <PageHero
    eyebrow="About Aqualina"
    title="Pure water. Thoughtful service. A promise in every bottle."
    subtitle="We are a Kenyan water company dedicated to making safe, refreshing drinking water an easy part of everyday life."
    label="About Us"
    image="/page-hero-aqua.webp"
    image-avif="/page-hero-aqua.avif"
  />

  <!-- Our story -->
  <section class="section-pad relative overflow-hidden bg-white">
    <div
      class="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sky-100/60 blur-3xl"
      aria-hidden="true"
    ></div>

    <div class="container-page relative">
      <div class="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <!-- Visual -->
        <div v-reveal class="relative">
          <div class="lg:sticky lg:top-28">
            <div class="glass overflow-hidden rounded-[2rem] p-2.5">
              <img
                v-image-load
                :src="storyImg"
                alt="Aqualina purified drinking water bottle"
                class="h-auto w-full rounded-[1.6rem]"
                width="612"
                height="1280"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="mt-5 rounded-3xl border border-sky-100 bg-sky-50/80 p-6">
              <div class="flex items-center gap-3">
                <span
                  class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-500 text-white shadow-lg shadow-sky-500/20"
                >
                  <AppIcon name="droplet" class="h-5 w-5" />
                </span>
                <div>
                  <p class="font-heading text-sm font-semibold text-cyan-950">Our mission</p>
                  <p class="text-xs uppercase tracking-[0.14em] text-sky-700">Clean water, every day</p>
                </div>
              </div>
              <p class="mt-4 text-sm leading-relaxed text-slate-600">
                To deliver clean, safe and refreshing water while setting the standard for quality,
                trust and innovation in the bottled water industry.
              </p>
            </div>
          </div>
        </div>

        <!-- Copy -->
        <div v-reveal="100">
          <span class="section-eyebrow">
            <AppIcon name="droplet" class="h-3.5 w-3.5 text-sky-500" />
            Our story
          </span>
          <h2 class="section-title mt-4">Water is essential. How we deliver it matters.</h2>

          <div class="prose-aqualina mt-5">
            <p>
              At Aqualina, we are dedicated to providing pure, refreshing and high-quality bottled
              water that supports healthier lifestyles and meets the everyday needs of our
              customers. From the very beginning, our vision has been to become a trusted household
              and business name by consistently delivering safe drinking water produced to the
              highest standards of hygiene, quality and reliability.
            </p>

            <h3>Quality in every drop</h3>
            <p>
              We understand that water is one of life's most essential resources. Through modern
              purification systems, advanced filtration technology and strict quality assurance
              procedures, we carefully process our water to maintain freshness, clarity and great
              taste in every sip. Each bottle is hygienically packaged and handled with care
              throughout every stage of production and distribution.
            </p>

            <h3>Built around the people we serve</h3>
            <p>
              Our company is built on trust, integrity, consistency and service. We work hard to
              create products that individuals, families, offices, hotels, restaurants, schools and
              organisations can depend on every day. Customer satisfaction remains at the centre of
              everything we do, which is why we focus on strong relationships, professionalism,
              responsiveness and reliable delivery.
            </p>

            <h3>Growing responsibly</h3>
            <p>
              We continuously invest in improving our operations, embracing innovation and
              maintaining efficient systems that allow us to serve growing communities with speed
              and dependability. We are also committed to operating responsibly and contributing
              positively to the environment and the communities we serve.
            </p>

            <h3>Our promise</h3>
            <p>
              As we continue to grow, our mission remains clear: to deliver clean, safe and
              refreshing water while setting the standard for quality, trust and innovation in the
              bottled water industry. At Aqualina, every bottle represents our promise of purity,
              care and excellence.
            </p>
          </div>

          <div class="mt-8 flex flex-wrap gap-3">
            <RouterLink to="/products" class="btn-primary">
              Explore our products
              <AppIcon name="arrow-right" class="h-4 w-4" />
            </RouterLink>
            <RouterLink to="/order" class="btn-secondary">Place an order</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Values -->
  <section class="aqua-mesh section-pad relative overflow-hidden">
    <div
      class="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-cyan-200/30 blur-3xl"
      aria-hidden="true"
    ></div>

    <div class="container-page relative">
      <SectionHeading
        eyebrow="What guides us"
        title="Values you can taste"
        lead="The standards behind our water, our deliveries and every conversation with our team."
        v-reveal
      />

      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <article
          v-for="(value, index) in values"
          :key="value.title"
          v-reveal="index * 80"
          class="card-glass card-hover p-7"
        >
          <div
            class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-500/25"
          >
            <AppIcon :name="value.icon" class="h-6 w-6" />
          </div>
          <h3 class="mt-5 font-heading text-lg font-semibold text-cyan-950">{{ value.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ value.description }}</p>
        </article>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Let's work together"
    title="Bring fresher water to your home or team"
    text="Whether you are ordering for your family, restocking an office pantry or planning water for an event, Aqualina is ready to help."
    primary-label="Order water"
  />
</template>

<script setup>
import PageHero from "../ui/PageHero.vue";
import SectionHeading from "../ui/SectionHeading.vue";
import CtaBand from "../ui/CtaBand.vue";
import AppIcon from "../ui/AppIcon.vue";
import storyImg from "../../assets/aqualina-product.webp";

const values = [
  {
    title: "Purity",
    description:
      "Careful purification, filtration and handling standards that protect the freshness of every drop.",
    icon: "shield",
  },
  {
    title: "Reliability",
    description:
      "Dependable deliveries and clear communication, so your water arrives when you expect it.",
    icon: "truck",
  },
  {
    title: "Integrity",
    description:
      "Honest service, consistent quality and respect for every customer and every order.",
    icon: "check",
  },
  {
    title: "Care",
    description:
      "A people-first approach that extends from our team to the homes and businesses we serve.",
    icon: "users",
  },
];
</script>
