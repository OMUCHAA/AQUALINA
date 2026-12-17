<template>
  <PageHero
    eyebrow="Blog & updates"
    title="Water insights for healthier homes and workplaces"
    subtitle="Practical guidance on water quality, office hydration, dispensers and getting the most from every delivery."
    label="Blog & Updates"
    :image="blogHero"
    :image-avif="blogHeroAvif"
    :image-width="1600"
    :image-height="1370"
  />

  <section class="section-pad bg-white">
    <div class="container-page">
      <SectionHeading
        eyebrow="From the Aqualina team"
        title="Fresh thinking, one glass at a time"
        lead="Simple, useful reads for anyone who cares about better water at home, at work or on the go."
        v-reveal
      />

      <div class="mt-12 grid gap-6 lg:grid-cols-12">
        <!-- Featured post -->
        <article
          v-if="posts[0]"
          v-reveal
          class="card-glass card-hover group flex flex-col overflow-hidden lg:col-span-7"
        >
          <RouterLink :to="`/blog/${posts[0].slug}`" class="relative block aspect-[16/9] overflow-hidden bg-sky-50" :aria-label="`Read ${posts[0].title}`">
            <img
              v-image-load
              :src="posts[0].image"
              :alt="posts[0].alt"
              class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              width="1200"
              height="800"
              loading="lazy"
              decoding="async"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-cyan-950/35 via-transparent to-transparent" aria-hidden="true"></div>
            <span class="absolute left-5 top-5 rounded-full border border-white/50 bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-700 backdrop-blur">
              Featured
            </span>
          </RouterLink>

          <div class="flex flex-1 flex-col p-6 sm:p-7">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.14em] text-sky-700">
              <span>{{ posts[0].category }}</span>
              <span class="h-1 w-1 rounded-full bg-sky-300" aria-hidden="true"></span>
              <time :datetime="posts[0].dateISO">{{ posts[0].date }}</time>
              <span class="h-1 w-1 rounded-full bg-sky-300" aria-hidden="true"></span>
              <span>{{ posts[0].readTime }}</span>
            </div>
            <h2 class="mt-3 font-heading text-2xl font-bold leading-snug text-cyan-950 sm:text-3xl">
              <RouterLink :to="`/blog/${posts[0].slug}`" class="transition hover:text-sky-700">
                {{ posts[0].title }}
              </RouterLink>
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {{ posts[0].excerpt }}
            </p>
            <RouterLink
              :to="`/blog/${posts[0].slug}`"
              class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition hover:text-sky-800"
            >
              Read the article
              <AppIcon name="arrow-right" class="h-4 w-4" />
            </RouterLink>
          </div>
        </article>

        <!-- Other posts -->
        <div class="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          <article
            v-for="(post, index) in posts.slice(1)"
            :key="post.slug"
            v-reveal="80 + index * 60"
            class="card-glass card-hover group flex flex-col overflow-hidden sm:flex-row lg:flex-row"
          >
            <RouterLink
              :to="`/blog/${post.slug}`"
              class="relative block h-44 shrink-0 overflow-hidden bg-sky-50 sm:w-40 lg:w-44"
              :aria-label="`Read ${post.title}`"
            >
              <img
                v-image-load
                :src="post.image"
                :alt="post.alt"
                class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </RouterLink>
            <div class="flex flex-1 flex-col p-5">
              <div class="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-sky-700">
                <span>{{ post.category }}</span>
                <span class="h-1 w-1 rounded-full bg-sky-300" aria-hidden="true"></span>
                <span>{{ post.readTime }}</span>
              </div>
              <h2 class="mt-2 font-heading text-lg font-semibold leading-snug text-cyan-950">
                <RouterLink :to="`/blog/${post.slug}`" class="transition hover:text-sky-700">
                  {{ post.title }}
                </RouterLink>
              </h2>
              <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                {{ post.excerpt }}
              </p>
              <RouterLink
                :to="`/blog/${post.slug}`"
                class="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-sky-700 transition hover:text-sky-800"
              >
                Read article
                <AppIcon name="arrow-right" class="h-3.5 w-3.5" />
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>

  <CtaBand
    eyebrow="Thirsty for better water?"
    title="Put the insights to work in your home or office"
    text="Order purified bottled water, arrange refills or ask our team to recommend a setup that fits your space."
  />
</template>

<script setup>
import PageHero from "../ui/PageHero.vue";
import SectionHeading from "../ui/SectionHeading.vue";
import CtaBand from "../ui/CtaBand.vue";
import AppIcon from "../ui/AppIcon.vue";
import { posts } from "../../data/posts";
import blogHero from "../../assets/water-hero.webp";
import blogHeroAvif from "../../assets/water-hero.avif";
</script>
