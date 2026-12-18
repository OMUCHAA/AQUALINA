<template>
  <section
    class="relative isolate overflow-hidden bg-gradient-to-b from-cyan-950 via-sky-950 to-cyan-950 lg:flex lg:aspect-[2/1] lg:items-center lg:bg-cyan-950"
    aria-labelledby="hero-heading"
  >
    <!-- Ambient backdrop for the stacked layout -->
    <div
      class="pointer-events-none absolute inset-0 lg:hidden"
      aria-hidden="true"
      style="
        background: radial-gradient(
            48rem 30rem at 12% 0%,
            rgba(14, 165, 233, 0.28),
            transparent 62%
          ),
          radial-gradient(
            40rem 26rem at 92% 98%,
            rgba(34, 211, 238, 0.18),
            transparent 64%
          );
      "
    ></div>

    <!-- Copy -->
    <div class="container-page relative z-30">
      <div
        class="max-w-[30rem] pb-8 pt-9 text-left sm:pb-10 sm:pt-12 lg:max-w-[26rem] lg:py-0 xl:max-w-[28rem] 2xl:max-w-[30rem]"
      >
        <span
          class="animate-fade-up inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-100 shadow-lg shadow-cyan-950/20 backdrop-blur-md sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.22em]"
        >
          <AppIcon name="droplet" class="h-3.5 w-3.5 shrink-0 text-cyan-300" />
          Aqualina · Purified drinking water
        </span>

        <h1
          id="hero-heading"
          class="animate-fade-up animation-delay-150 mt-4 font-heading text-[2.3rem] font-extrabold leading-[1.05] tracking-tight text-white sm:mt-5 sm:text-[2.9rem] lg:mt-4 lg:text-[2.55rem] xl:mt-5 xl:text-[3.15rem] 2xl:text-[3.3rem]"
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
          class="animate-fade-up animation-delay-300 mt-4 max-w-xl text-sm leading-relaxed text-cyan-50/95 [text-shadow:0_1px_14px_rgba(2,20,38,0.45)] sm:mt-5 sm:text-base lg:mt-4 lg:text-[15px] xl:mt-5 xl:text-lg"
        >
          Premium bottled drinking water for homes, offices and businesses — purified,
          sealed and delivered across Nairobi with care.
        </p>

        <div
          class="animate-fade-up animation-delay-450 mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-3 lg:mt-5 xl:mt-7"
        >
          <RouterLink
            to="/products"
            class="btn-white !px-4 !py-2.5 text-[13px] sm:!px-6 sm:!py-3 sm:text-sm"
          >
            Explore our products
            <AppIcon name="arrow-right" class="h-4 w-4" />
          </RouterLink>
          <RouterLink
            to="/order"
            class="btn-ghost border border-white/35 bg-white/10 !px-4 !py-2.5 text-[13px] backdrop-blur-md hover:bg-white/20 sm:!px-6 sm:!py-3 sm:text-sm"
          >
            Order water
          </RouterLink>
        </div>

        <ul
          class="animate-fade-up animation-delay-450 mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-cyan-50/95 sm:mt-7 sm:gap-x-5 sm:text-sm lg:mt-4 lg:gap-x-3.5 lg:text-[12.5px] xl:mt-6 xl:gap-x-5 xl:text-sm"
        >
          <li
            v-for="item in trustPoints"
            :key="item"
            class="inline-flex items-center gap-1.5 sm:gap-2"
          >
            <span
              class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/20 text-cyan-200"
            >
              <AppIcon name="check" class="h-3 w-3" />
            </span>
            {{ item }}
          </li>
        </ul>

        <div
          class="animate-fade-up animation-delay-450 mt-5 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-left backdrop-blur-md sm:mt-7 sm:px-4 sm:py-3 lg:mt-4 xl:mt-6"
        >
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-cyan-400 text-white shadow-lg shadow-cyan-500/25 sm:h-10 sm:w-10"
          >
            <AppIcon name="users" class="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span>
            <span class="block font-heading text-base font-bold text-white">1,200+</span>
            <span class="block text-[11px] uppercase tracking-[0.16em] text-cyan-100/75">
              Happy customers
            </span>
          </span>
        </div>
      </div>
    </div>

    <!-- Carousel: in-flow card on small screens, full-bleed backdrop on desktop -->
    <div
      class="hero-carousel relative z-10 mx-auto w-full max-w-3xl px-4 pb-9 sm:px-6 sm:pb-11 md:absolute md:inset-0 md:z-0 md:m-0 md:max-w-none md:p-0"
    >
      <div
        class="hero-stage relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 shadow-[0_28px_70px_-30px_rgba(2,20,38,0.85)] sm:aspect-[2/1] md:aspect-auto md:h-full md:rounded-none md:border-0 md:shadow-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Aqualina bottled drinking water collection"
      >
        <div
          v-for="(slide, index) in slides"
          :key="slide.id"
          class="hero-slide"
          :class="{
            'is-active': index === activeIndex,
            'is-leaving': index === leavingIndex,
          }"
          role="group"
          aria-roledescription="slide"
          :aria-label="`${index + 1} of ${slides.length}`"
          :aria-hidden="index !== activeIndex ? 'true' : undefined"
        >
          <picture>
            <source type="image/webp" :srcset="slide.srcset" :sizes="slide.sizes" />
            <img
              :ref="(el) => setSlideImage(index, el)"
              :src="slide.png"
              :alt="slide.alt"
              width="1774"
              height="887"
              class="h-full w-full select-none object-cover object-right lg:object-center"
              :loading="index === 0 || preloadReady ? 'eager' : 'lazy'"
              :fetchpriority="index === 0 ? 'high' : preloadReady ? 'low' : undefined"
              decoding="async"
              draggable="false"
              @load="onSlideLoad(index)"
            />
          </picture>
        </div>

        <!-- Desktop readability overlay (keeps the bottles on the right untouched) -->
        <div class="hero-overlay hidden md:block" aria-hidden="true"></div>

        <!-- Desktop bottom fade into the next section -->
        <div
          class="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden h-14 bg-gradient-to-t from-[#f8fbff] via-[#f8fbff]/35 to-transparent lg:block"
          aria-hidden="true"
        ></div>
      </div>

      <!-- Carousel indicators -->
      <div
        class="mt-3.5 flex items-center justify-center gap-0.5 lg:absolute lg:bottom-5 lg:left-1/2 lg:z-30 lg:mt-0 lg:-translate-x-1/2 lg:gap-1 lg:rounded-full lg:border lg:border-white/25 lg:bg-cyan-950/50 lg:p-2 lg:backdrop-blur-md xl:bottom-6"
      >
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          class="group flex h-5 items-center justify-center px-1"
          :aria-label="`Show bottled water image ${index + 1} of ${slides.length}`"
          :aria-current="index === activeIndex ? 'true' : undefined"
          @click="selectSlide(index)"
        >
          <span
            class="block h-1.5 rounded-full transition-all duration-500"
            :class="
              index === activeIndex
                ? 'w-6 bg-white'
                : 'w-1.5 bg-white/45 group-hover:bg-white/80 lg:bg-white/55'
            "
          ></span>
        </button>
      </div>
    </div>

    <!-- Mobile bottom fade into the next section -->
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-9 bg-gradient-to-t from-[#f8fbff] via-[#f8fbff]/35 to-transparent lg:hidden"
      aria-hidden="true"
    ></div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import AppIcon from "./ui/AppIcon.vue";

const SLIDE_INTERVAL = 7000;
const FADE_DURATION = 1500;
const HERO_SIZES =
  "(min-width: 1024px) 100vw, (min-width: 768px) 720px, calc(100vw - 2rem)";

const webpSrcset = (n) =>
  `/hero${n}-800.webp 800w, /hero${n}-1280.webp 1280w, /hero${n}.webp 1774w`;

const slides = [
  {
    id: "hero-1",
    webp: "/hero1.webp",
    png: "/hero1.png",
    srcset: webpSrcset(1),
    sizes: HERO_SIZES,
    alt: "Aqualina bottled drinking water collection with 1500ml, 500ml and 5L bottles",
  },
  {
    id: "hero-2",
    webp: "/hero2.webp",
    png: "/hero2.png",
    srcset: webpSrcset(2),
    sizes: HERO_SIZES,
    alt: "Aqualina bottled drinking water in 1500ml, 750ml, 500ml, 300ml and 5L bottles",
  },
  {
    id: "hero-3",
    webp: "/hero3.webp",
    png: "/hero3.png",
    srcset: webpSrcset(3),
    sizes: HERO_SIZES,
    alt:
      "Aqualina bottled drinking water in 600ml, 1500ml and 500ml bottles with a water splash",
  },
  {
    id: "hero-4",
    webp: "/hero4.webp",
    png: "/hero4.png",
    srcset: webpSrcset(4),
    sizes: HERO_SIZES,
    alt: "Aqualina bottled drinking water in 1500ml, 1000ml, 500ml, 330ml and 5L bottles",
  },
];

const trustPoints = ["Purified & safe", "Fast Nairobi delivery", "Bottles & refills"];

const activeIndex = ref(0);
const leavingIndex = ref(-1);
const preloadReady = ref(false);

const slideImages = [];
const loadedSlides = [false, false, false, false];

let preloadLink = null;
let intervalId = null;
let leaveTimer = null;
let preloadIdleId = null;
let preloadTimeoutId = null;

const setSlideImage = (index, el) => {
  if (el) slideImages[index] = el;
};

// Preload only the first hero image up front so it is never delayed by the
// other slides. The remaining images are promoted to eager once the first one
// has decoded, so every cross-fade is ready well before its turn.
if (typeof document !== "undefined") {
  preloadLink = document.createElement("link");
  preloadLink.rel = "preload";
  preloadLink.as = "image";
  preloadLink.type = "image/webp";
  preloadLink.href = slides[0].webp;
  preloadLink.setAttribute("imagesrcset", slides[0].srcset);
  preloadLink.setAttribute("imagesizes", slides[0].sizes);
  preloadLink.setAttribute("fetchpriority", "high");
  document.head.appendChild(preloadLink);
}

const enablePreload = () => {
  preloadReady.value = true;
};

const scheduleRemainingPreload = () => {
  if (preloadReady.value || typeof window === "undefined") return;

  if ("requestIdleCallback" in window) {
    if (preloadIdleId !== null) return;
    preloadIdleId = window.requestIdleCallback(
      () => {
        preloadIdleId = null;
        enablePreload();
      },
      { timeout: 800 }
    );
  } else {
    enablePreload();
  }
};

const onSlideLoad = (index) => {
  loadedSlides[index] = true;
  if (index === 0) scheduleRemainingPreload();
};

const isSlideReady = (index) => {
  if (loadedSlides[index]) return true;
  const img = slideImages[index];
  const ready = Boolean(img && img.complete && img.naturalWidth > 0);
  if (ready) loadedSlides[index] = true;
  return ready;
};

const stopLeaveTimer = () => {
  if (leaveTimer !== null) {
    window.clearTimeout(leaveTimer);
    leaveTimer = null;
  }
};

const goToSlide = (index) => {
  if (index === activeIndex.value || index < 0 || index >= slides.length) return;

  stopLeaveTimer();
  // Keep the outgoing slide fully opaque underneath while the incoming slide
  // fades in on top. This produces a true cross-fade with no brightness dip or
  // blank frame, then the old slide is hidden once the fade completes.
  leavingIndex.value = activeIndex.value;
  activeIndex.value = index;
  leaveTimer = window.setTimeout(() => {
    leavingIndex.value = -1;
    leaveTimer = null;
  }, FADE_DURATION);
};

const advanceSlide = () => {
  for (let step = 1; step <= slides.length; step++) {
    const candidate = (activeIndex.value + step) % slides.length;
    if (candidate === activeIndex.value) return;
    if (isSlideReady(candidate)) {
      goToSlide(candidate);
      return;
    }
  }
};

const selectSlide = (index) => {
  if (index === activeIndex.value || !isSlideReady(index)) return;
  goToSlide(index);
  // Give a manually selected slide a full interval before auto-advancing.
  startTimer();
};

const startTimer = () => {
  stopTimer();
  intervalId = window.setInterval(advanceSlide, SLIDE_INTERVAL);
};

const stopTimer = () => {
  if (intervalId !== null) {
    window.clearInterval(intervalId);
    intervalId = null;
  }
};

const onVisibilityChange = () => {
  if (document.hidden) {
    stopTimer();
  } else {
    startTimer();
  }
};

onMounted(() => {
  const firstImage = slideImages[0];
  if (firstImage && firstImage.complete && firstImage.naturalWidth > 0) {
    loadedSlides[0] = true;
    scheduleRemainingPreload();
  }

  // Safety net for very slow or failed first-image loads.
  preloadTimeoutId = window.setTimeout(enablePreload, 3500);

  startTimer();
  document.addEventListener("visibilitychange", onVisibilityChange);
});

onBeforeUnmount(() => {
  stopTimer();
  stopLeaveTimer();
  document.removeEventListener("visibilitychange", onVisibilityChange);

  if (preloadIdleId !== null && "cancelIdleCallback" in window) {
    window.cancelIdleCallback(preloadIdleId);
  }
  if (preloadTimeoutId !== null) {
    window.clearTimeout(preloadTimeoutId);
  }
  if (preloadLink && preloadLink.parentNode) {
    preloadLink.parentNode.removeChild(preloadLink);
  }
});
</script>

<style scoped>
.hero-slide {
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0;
  transition: opacity 1.5s ease-in-out;
  pointer-events: none;
}

.hero-slide:not(.is-active):not(.is-leaving) {
  transition: none;
}

.hero-slide.is-leaving {
  z-index: 1;
  opacity: 1;
  transition: none;
}

.hero-slide.is-active {
  z-index: 2;
  opacity: 1;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: 10;
  pointer-events: none;
  /* Layered radial + linear falloff: keeps the copy area deep enough for
     contrast while dissolving gradually into the artwork on the right. */
  background: radial-gradient(
      78% 135% at 6% 48%,
      rgba(2, 18, 34, 0.94) 0%,
      rgba(2, 22, 40, 0.9) 32%,
      rgba(2, 26, 48, 0.82) 46%,
      rgba(3, 30, 56, 0.67) 56%,
      rgba(4, 38, 70, 0.45) 66%,
      rgba(4, 46, 82, 0.22) 76%,
      rgba(4, 52, 92, 0.06) 86%,
      transparent 94%
    ),
    linear-gradient(
      90deg,
      rgba(2, 18, 34, 0.42) 0%,
      rgba(2, 22, 40, 0.3) 28%,
      rgba(2, 26, 48, 0.2) 40%,
      rgba(2, 28, 52, 0.09) 50%,
      rgba(2, 30, 54, 0.03) 60%,
      transparent 70%
    );
}
</style>
