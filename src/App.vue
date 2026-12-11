<template>
  <Telbar />
  <Nav />

  <main id="main-content" tabindex="-1" class="min-h-[100svh] outline-none">
    <RouterView v-slot="{ Component, route: currentRoute }">
      <Transition name="page" mode="out-in">
        <div :key="currentRoute.path">
          <component :is="Component" />
        </div>
      </Transition>
    </RouterView>
  </main>

  <a
    href="https://wa.me/254780818238?text=Hello%20Aqualina%2C%20I%27d%20like%20to%20order%20drinking%20water."
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with Aqualina on WhatsApp"
    class="group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_35px_-10px_rgba(18,140,70,0.7)] ring-4 ring-white/70 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1fb85a] hover:shadow-[0_18px_40px_-10px_rgba(18,140,70,0.8)] focus-visible:ring-4 sm:bottom-6 sm:right-6"
  >
    <AppIcon name="whatsapp" class="h-7 w-7" />
    <span
      aria-hidden="true"
      class="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-cyan-950 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block"
    >
      Chat on WhatsApp
    </span>
  </a>

  <Footer />
</template>

<script setup>
import Nav from "./components/Nav.vue";
import Telbar from "./components/Telbar.vue";
import Footer from "./components/Footer.vue";
import AppIcon from "./components/ui/AppIcon.vue";
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition:
    opacity 0.18s ease,
    transform 0.18s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.page-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
}
</style>
