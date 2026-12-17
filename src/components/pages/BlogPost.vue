<template>
  <template v-if="post">
    <PageHero
      :eyebrow="post.category"
      :title="post.title"
      :subtitle="post.excerpt"
      label="Article"
      parent-label="Blog"
      parent-to="/blog"
      :image="postHero"
      :image-avif="postHeroAvif"
      :image-width="1600"
      :image-height="1370"
    />

    <article class="section-pad bg-white">
      <div class="container-page">
        <div class="mx-auto max-w-5xl">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <RouterLink
              to="/blog"
              class="inline-flex items-center gap-2 text-sm font-medium text-sky-700 transition hover:text-sky-800"
            >
              <AppIcon name="arrow-right" class="h-4 w-4 rotate-180" />
              Back to all articles
            </RouterLink>
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
              <span class="text-sky-700">{{ post.category }}</span>
              <span class="h-1 w-1 rounded-full bg-sky-300" aria-hidden="true"></span>
              <time :datetime="post.dateISO">{{ post.date }}</time>
              <span class="h-1 w-1 rounded-full bg-sky-300" aria-hidden="true"></span>
              <span>{{ post.readTime }}</span>
            </div>
          </div>

          <div class="glass mt-6 overflow-hidden rounded-[2rem] p-2.5">
            <img
              v-image-load
              :src="post.image"
              :alt="post.alt"
              class="aspect-[16/9] h-auto w-full rounded-[1.6rem] object-cover"
              width="1200"
              height="800"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>

          <div class="mt-10 grid gap-10 lg:grid-cols-[1fr_280px] lg:gap-12">
            <div>
              <div class="prose-aqualina">
                <template v-for="(block, index) in post.content" :key="index">
                  <h2 v-if="block.type === 'h2'">{{ block.text }}</h2>

                  <ul v-else-if="block.type === 'ul'">
                    <li v-for="item in block.items" :key="item">{{ item }}</li>
                  </ul>

                  <div
                    v-else-if="block.type === 'callout'"
                    class="not-prose my-8 rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-cyan-50 p-6"
                  >
                    <div class="flex items-start gap-3">
                      <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-sm">
                        <AppIcon name="droplet" class="h-5 w-5" />
                      </span>
                      <div>
                        <p class="text-sm leading-relaxed text-cyan-900">{{ block.text }}</p>
                        <RouterLink
                          to="/order"
                          class="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 transition hover:text-sky-800"
                        >
                          Order water
                          <AppIcon name="arrow-right" class="h-4 w-4" />
                        </RouterLink>
                      </div>
                    </div>
                  </div>

                  <p v-else>{{ block.text }}</p>
                </template>
              </div>

              <div class="mt-10 flex flex-col gap-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex items-center gap-3">
                  <span class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-cyan-500 font-heading text-sm font-bold text-white">
                    AQ
                  </span>
                  <div>
                    <p class="text-sm font-semibold text-cyan-950">The Aqualina team</p>
                    <p class="text-xs text-slate-500">Water insights for everyday life</p>
                  </div>
                </div>
                <RouterLink to="/contact" class="btn-secondary !px-5 !py-2.5 text-xs">
                  Ask a question
                  <AppIcon name="arrow-right" class="h-4 w-4" />
                </RouterLink>
              </div>
            </div>

            <!-- Sidebar -->
            <aside class="lg:pt-1">
              <div class="sticky top-28 space-y-5">
                <div class="rounded-3xl bg-cyan-950 p-6 text-white shadow-xl shadow-cyan-950/20">
                  <span class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                    <AppIcon name="droplet" class="h-5 w-5" />
                  </span>
                  <h2 class="mt-4 font-heading text-lg font-semibold text-white">
                    Need water delivered?
                  </h2>
                  <p class="mt-2 text-sm leading-relaxed text-cyan-100/75">
                    Order bottled water, refills or bulk supply for your home, office or event.
                  </p>
                  <RouterLink to="/order" class="btn-white mt-5 w-full">
                    Order water
                    <AppIcon name="arrow-right" class="h-4 w-4" />
                  </RouterLink>
                  <a
                    href="https://wa.me/254780818238"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn-ghost mt-3 w-full border border-white/25 bg-white/10 hover:bg-white/20"
                  >
                    <AppIcon name="whatsapp" class="h-4 w-4" />
                    WhatsApp us
                  </a>
                </div>

                <div v-if="related.length" class="card-glass p-6">
                  <h2 class="font-heading text-base font-semibold text-cyan-950">More from the blog</h2>
                  <ul class="mt-4 space-y-4">
                    <li v-for="item in related" :key="item.slug">
                      <RouterLink
                        :to="`/blog/${item.slug}`"
                        class="group block text-sm font-medium leading-snug text-cyan-900 transition hover:text-sky-700"
                      >
                        {{ item.title }}
                        <span class="mt-1 flex items-center gap-1 text-[11px] font-normal uppercase tracking-[0.12em] text-sky-700">
                          {{ item.readTime }}
                          <AppIcon name="arrow-right" class="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </RouterLink>
                    </li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </article>

    <CtaBand
      eyebrow="Keep the freshness flowing"
      title="Bring better water to your everyday routine"
      text="Explore our bottled water, refills and support services, or talk to our team about the right setup for your space."
    />
  </template>

  <section v-else class="section-pad bg-white">
    <div class="container-page text-center">
      <h1 class="section-title">Article not found</h1>
      <p class="section-lead mt-3">The article you are looking for may have moved.</p>
      <RouterLink to="/blog" class="btn-primary mt-6">Back to the blog</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed } from "vue";
import PageHero from "../ui/PageHero.vue";
import CtaBand from "../ui/CtaBand.vue";
import AppIcon from "../ui/AppIcon.vue";
import { findPost, posts } from "../../data/posts";
import postHero from "../../assets/water-hero.webp";
import postHeroAvif from "../../assets/water-hero.avif";

const props = defineProps({
  slug: {
    type: String,
    required: true,
  },
});

const post = computed(() => findPost(props.slug));
const related = computed(() =>
  posts.filter((item) => item.slug !== props.slug).slice(0, 2)
);
</script>
