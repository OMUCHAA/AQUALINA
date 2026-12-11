<template>
  <div :class="align === 'left' ? 'text-left' : 'text-center'">
    <span
      v-if="eyebrow"
      class="section-eyebrow"
      :class="dark ? '!border-white/20 !bg-white/10 !text-cyan-100' : ''"
    >
      <AppIcon name="droplet" class="h-3.5 w-3.5 text-sky-500" :class="dark ? '!text-cyan-300' : ''" />
      {{ eyebrow }}
    </span>

    <h2
      class="section-title mt-4"
      :class="[dark ? '!text-white' : '', align === 'left' ? '' : 'mx-auto max-w-3xl']"
    >
      {{ title }}
    </h2>

    <p
      v-if="lead"
      class="section-lead mt-4"
      :class="[dark ? '!text-cyan-100/80' : '', align === 'left' ? '!mx-0' : '']"
    >
      {{ lead }}
    </p>

    <slot />
  </div>
</template>

<script setup>
import AppIcon from "./AppIcon.vue";

defineProps({
  eyebrow: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    required: true,
  },
  lead: {
    type: String,
    default: "",
  },
  align: {
    type: String,
    default: "center",
    validator: (value) => ["left", "center"].includes(value),
  },
  dark: {
    type: Boolean,
    default: false,
  },
});
</script>
