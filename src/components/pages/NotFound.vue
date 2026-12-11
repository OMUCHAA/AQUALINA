<template>
  <section class="aqua-mesh flex min-h-[70vh] items-center py-16 sm:py-20">
    <div class="container-page">
      <div class="glass mx-auto max-w-2xl rounded-[2rem] p-8 text-center sm:p-12">
        <div class="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center">
          <span class="absolute inset-0 rounded-full bg-sky-100" aria-hidden="true"></span>
          <AppIcon name="droplet" class="relative h-10 w-10 text-sky-600" />
        </div>
        <p class="font-heading text-sm font-bold uppercase tracking-[0.28em] text-sky-600">404</p>
        <h1 class="mt-3 font-heading text-3xl font-bold text-cyan-950 sm:text-4xl">
          This drop seems to have gone missing
        </h1>
        <p class="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
          The page you were looking for could not be found. Let's get you back to fresh water and
          helpful information.
        </p>
        <div class="mt-7 flex flex-wrap justify-center gap-3">
          <RouterLink to="/" class="btn-primary">
            Back to home
            <AppIcon name="arrow-right" class="h-4 w-4" />
          </RouterLink>
          <RouterLink to="/products" class="btn-secondary">Browse products</RouterLink>
        </div>
        <div class="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 border-t border-sky-100 pt-6 text-sm">
          <RouterLink to="/order" class="font-medium text-sky-700 hover:text-sky-800">Order water</RouterLink>
          <RouterLink to="/faqs" class="font-medium text-sky-700 hover:text-sky-800">FAQs</RouterLink>
          <RouterLink to="/contact" class="font-medium text-sky-700 hover:text-sky-800">Contact us</RouterLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import AppIcon from "../ui/AppIcon.vue";
</script>
