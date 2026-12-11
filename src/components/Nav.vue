<template>
  <nav
    class="sticky top-0 z-50 border-b border-white/70 bg-white/80 shadow-[0_10px_35px_-28px_rgba(2,132,199,0.7)] backdrop-blur-2xl"
    aria-label="Main navigation"
  >
    <div class="container-page flex h-[72px] items-center justify-between gap-4 lg:h-20">
      <RouterLink
        to="/"
        class="flex shrink-0 items-center rounded-lg focus-visible:outline-offset-4"
        aria-label="Aqualina Water home"
      >
        <img
          v-image-load
          src="/aqualina-logo.webp"
          alt="Aqualina purified drinking water"
          width="520"
          height="208"
          class="h-12 w-auto sm:h-14 lg:h-16"
          loading="eager"
          fetchpriority="high"
          decoding="async"
        />
      </RouterLink>

      <!-- Desktop navigation -->
      <div class="hidden items-center gap-1 lg:flex xl:gap-2">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :class="['nav-link', isActive(item.to) ? 'nav-link-active' : '']"
          :aria-current="isActive(item.to) ? 'page' : undefined"
        >
          {{ item.label }}
        </RouterLink>
      </div>

      <div class="hidden items-center gap-4 lg:flex">
        <RouterLink
          to="/contact"
          class="hidden text-sm font-medium text-sky-800 transition hover:text-sky-600 xl:inline-flex"
        >
          Get a quote
        </RouterLink>
        <RouterLink to="/order" class="btn-primary !px-5 !py-2.5">
          Order water
          <AppIcon name="arrow-right" class="h-4 w-4" />
        </RouterLink>
      </div>

      <!-- Mobile toggle -->
      <button
        type="button"
        class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sky-100 bg-white/80 text-cyan-900 shadow-sm transition hover:border-sky-200 hover:bg-sky-50 lg:hidden"
        :aria-expanded="isOpen"
        aria-controls="mobile-menu"
        :aria-label="isOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="isOpen = !isOpen"
      >
        <AppIcon :name="isOpen ? 'close' : 'menu'" class="h-6 w-6" />
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="menu">
      <div
        v-if="isOpen"
        id="mobile-menu"
        class="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-sky-100 bg-white shadow-[0_30px_60px_-20px_rgba(3,105,161,0.35)] lg:hidden"
      >
        <div class="container-page py-5">
          <ul class="space-y-1">
            <li v-for="item in navItems" :key="item.to">
              <RouterLink
                :to="item.to"
                class="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-medium text-cyan-950 transition hover:bg-sky-50 hover:text-sky-700"
                :class="isActive(item.to) ? 'bg-sky-50 text-sky-700' : ''"
                :aria-current="isActive(item.to) ? 'page' : undefined"
                @click="closeMenu"
              >
                {{ item.label }}
                <AppIcon name="arrow-right" class="h-4 w-4 text-sky-500" />
              </RouterLink>
            </li>
          </ul>

          <div class="mt-5 grid gap-3 border-t border-sky-100 pt-5 sm:grid-cols-2">
            <RouterLink to="/order" class="btn-primary w-full" @click="closeMenu">
              Order water
              <AppIcon name="arrow-right" class="h-4 w-4" />
            </RouterLink>
            <RouterLink to="/contact" class="btn-secondary w-full" @click="closeMenu">
              Get a quote
            </RouterLink>
          </div>

          <div class="mt-5 flex flex-col gap-2 rounded-2xl bg-sky-50/80 p-4 text-sm text-cyan-900">
            <a href="tel:+254780818238" class="inline-flex items-center gap-2.5 font-medium">
              <AppIcon name="phone" class="h-4 w-4 text-sky-600" />
              +254 780 818 238
            </a>
            <a href="mailto:info@aqualina.co.ke" class="inline-flex items-center gap-2.5">
              <AppIcon name="mail" class="h-4 w-4 text-sky-600" />
              info@aqualina.co.ke
            </a>
            <a
              href="https://wa.me/254780818238"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2.5"
            >
              <AppIcon name="whatsapp" class="h-4 w-4 text-[#128C46]" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import AppIcon from "./ui/AppIcon.vue";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "FAQs", to: "/faqs" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const route = useRoute();
const isOpen = ref(false);

const isActive = (to) => {
  if (to === "/") return route.path === "/";
  return route.path === to || route.path.startsWith(`${to}/`);
};

const closeMenu = () => {
  isOpen.value = false;
};

const onKeydown = (event) => {
  if (event.key === "Escape") closeMenu();
};

watch(
  () => route.fullPath,
  () => closeMenu()
);

onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<style scoped>
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0.6rem 0.7rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #164e63;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.nav-link:hover {
  color: #0284c7;
  background-color: rgba(224, 242, 254, 0.65);
}

.nav-link-active {
  color: #0369a1;
  font-weight: 600;
}

.nav-link-active::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 0.18rem;
  height: 2px;
  width: 1.15rem;
  transform: translateX(-50%);
  border-radius: 9999px;
  background: linear-gradient(90deg, #0ea5e9, #22d3ee);
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .menu-enter-active,
  .menu-leave-active {
    transition: none;
  }
}
</style>
