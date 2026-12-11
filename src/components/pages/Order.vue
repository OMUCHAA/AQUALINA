<template>
  <PageHero
    eyebrow="Order water"
    title="Fresh water is only a few details away"
    subtitle="Tell us what you need and where it should go. We will confirm availability, pricing and delivery with you directly."
    label="Order Water"
    image="/page-hero-aqua.webp"
    image-avif="/page-hero-aqua.avif"
  />

  <section class="section-pad bg-white">
    <div class="container-page">
      <div class="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <!-- Form -->
        <div v-reveal class="glass rounded-[2rem] p-6 sm:p-8">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="font-heading text-2xl font-bold text-cyan-950">Place your order</h2>
              <p class="mt-1 text-sm text-slate-500">
                Fields marked with <span class="text-sky-600">*</span> are required.
              </p>
            </div>
            <span
              class="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold text-emerald-700"
            >
              <AppIcon name="whatsapp" class="h-3.5 w-3.5" />
              WhatsApp checkout
            </span>
          </div>

          <div
            class="mt-5 flex items-start gap-3 rounded-2xl border border-sky-100 bg-sky-50/80 p-4 text-xs leading-relaxed text-cyan-900 sm:text-sm"
            role="note"
          >
            <AppIcon name="support" class="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
            <p>
              Submitting this form opens WhatsApp with your order details filled in. No payment is
              taken here — our team will confirm everything with you first.
            </p>
          </div>

          <form ref="formRef" class="mt-6 grid gap-5 sm:grid-cols-2" @submit.prevent="submitOrder">
            <div>
              <label for="order-name" class="field-label">Full name <span class="text-sky-600">*</span></label>
              <input
                id="order-name"
                v-model.trim="form.name"
                type="text"
                name="name"
                autocomplete="name"
                required
                placeholder="Your name"
                class="field-input"
              />
            </div>

            <div>
              <label for="order-phone" class="field-label">Phone number <span class="text-sky-600">*</span></label>
              <input
                id="order-phone"
                v-model.trim="form.phone"
                type="tel"
                name="phone"
                autocomplete="tel"
                inputmode="tel"
                required
                placeholder="+254 7XX XXX XXX"
                class="field-input"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="order-email" class="field-label">Email address <span class="text-slate-400">(optional)</span></label>
              <input
                id="order-email"
                v-model.trim="form.email"
                type="email"
                name="email"
                autocomplete="email"
                placeholder="you@example.com"
                class="field-input"
              />
            </div>

            <div>
              <label for="order-product" class="field-label">Product <span class="text-sky-600">*</span></label>
              <select
                id="order-product"
                v-model="form.product"
                name="product"
                required
                class="field-select"
              >
                <option v-for="product in products" :key="product.slug" :value="product.slug">
                  {{ product.name }}
                </option>
              </select>
            </div>

            <div>
              <label for="order-quantity" class="field-label">Number of units <span class="text-sky-600">*</span></label>
              <input
                id="order-quantity"
                v-model.number="form.quantity"
                type="number"
                name="quantity"
                min="1"
                max="500"
                inputmode="numeric"
                required
                class="field-input"
              />
            </div>

            <div>
              <label for="order-area" class="field-label">Delivery area <span class="text-sky-600">*</span></label>
              <input
                id="order-area"
                v-model.trim="form.area"
                type="text"
                name="area"
                autocomplete="address-level2"
                required
                placeholder="E.g. Westlands, Nairobi"
                class="field-input"
              />
            </div>

            <div>
              <label for="order-date" class="field-label">Preferred delivery date</label>
              <input
                id="order-date"
                v-model="form.date"
                type="date"
                name="date"
                :min="today"
                class="field-input"
              />
            </div>

            <div class="sm:col-span-2">
              <label for="order-address" class="field-label">Delivery address <span class="text-sky-600">*</span></label>
              <textarea
                id="order-address"
                v-model.trim="form.address"
                name="address"
                autocomplete="street-address"
                required
                rows="3"
                placeholder="Building, street, floor or any helpful delivery notes"
                class="field-textarea"
              ></textarea>
            </div>

            <div class="sm:col-span-2">
              <label for="order-notes" class="field-label">Additional notes <span class="text-slate-400">(optional)</span></label>
              <textarea
                id="order-notes"
                v-model.trim="form.notes"
                name="notes"
                rows="3"
                placeholder="Preferred bottle sizes, repeat delivery, gate access, etc."
                class="field-textarea"
              ></textarea>
            </div>

            <div class="sm:col-span-2 flex flex-col gap-4 border-t border-sky-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-xs leading-relaxed text-slate-500">
                By sending your order you agree to be contacted about availability and delivery.
              </p>
              <button type="submit" class="btn-primary w-full shrink-0 sm:w-auto">
                Send order on WhatsApp
                <AppIcon name="whatsapp" class="h-4 w-4" />
              </button>
            </div>
          </form>

          <div v-if="submitted" class="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900" role="status" aria-live="polite">
            <p class="font-medium">Your order details are ready.</p>
            <p class="mt-1 text-emerald-800/80">
              If WhatsApp did not open automatically,
              <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="font-semibold underline underline-offset-2">
                tap here to send your order
              </a>.
            </p>
          </div>
        </div>

        <!-- Summary -->
        <aside v-reveal="100" class="space-y-5">
          <div class="card-glass overflow-hidden">
            <div class="relative aspect-[16/10] overflow-hidden bg-sky-50">
              <img
                v-image-load
                :src="selectedProduct.image"
                :alt="selectedProduct.alt"
                class="h-full w-full object-cover"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <span
                class="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-700 backdrop-blur"
              >
                Your selection
              </span>
            </div>
            <div class="p-6">
              <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-700">
                {{ selectedProduct.category }}
              </p>
              <h2 class="mt-2 font-heading text-xl font-semibold text-cyan-950">
                {{ selectedProduct.name }}
              </h2>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">
                {{ selectedProduct.description }}
              </p>
              <ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Available sizes">
                <li
                  v-for="size in selectedProduct.sizes"
                  :key="size"
                  class="rounded-full border border-sky-100 bg-sky-50/80 px-2.5 py-1 text-[11px] font-medium text-sky-800"
                >
                  {{ size }}
                </li>
              </ul>
            </div>
          </div>

          <div class="rounded-3xl bg-cyan-950 p-6 text-white shadow-xl shadow-cyan-950/20">
            <h2 class="font-heading text-lg font-semibold text-white">Prefer to talk?</h2>
            <p class="mt-2 text-sm leading-relaxed text-cyan-100/75">
              Call or WhatsApp our team if you would like help choosing sizes, planning repeat
              deliveries or checking availability in your area.
            </p>
            <div class="mt-5 space-y-3">
              <a href="tel:+254780818238" class="btn-white w-full">
                <AppIcon name="phone" class="h-4 w-4" />
                +254 780 818 238
              </a>
              <a
                href="https://wa.me/254780818238"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-ghost w-full border border-white/25 bg-white/10 hover:bg-white/20"
              >
                <AppIcon name="whatsapp" class="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
            <p class="mt-4 flex items-center gap-2 text-xs text-cyan-100/60">
              <AppIcon name="clock" class="h-3.5 w-3.5" />
              Mon – Sat, 8am – 6pm
            </p>
          </div>
        </aside>
      </div>


    </div>
  </section>

  <!-- How it works -->
  <section class="aqua-mesh section-pad">
    <div class="container-page">
      <SectionHeading
        eyebrow="What happens next"
        title="From message to delivery, kept simple"
        lead="Once your details reach our team, we take care of the rest."
        v-reveal
      />

      <div class="mt-12 grid gap-5 md:grid-cols-3">
        <article
          v-for="(step, index) in steps"
          :key="step.title"
          v-reveal="index * 80"
          class="card-glass p-7"
        >
          <span class="font-heading text-4xl font-extrabold text-sky-100" aria-hidden="true">
            0{{ index + 1 }}
          </span>
          <div
            class="mt-2 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white shadow-lg shadow-sky-500/20"
          >
            <AppIcon :name="step.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-4 font-heading text-lg font-semibold text-cyan-950">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ step.description }}</p>
        </article>
      </div>

      <p class="mt-8 text-center text-sm text-slate-600">
        Have a question before ordering?
        <RouterLink to="/faqs" class="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-800">
          Read our FAQs
        </RouterLink>
        or
        <RouterLink to="/contact" class="font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-800">
          contact our team
        </RouterLink>.
      </p>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { useRoute } from "vue-router";
import PageHero from "../ui/PageHero.vue";
import SectionHeading from "../ui/SectionHeading.vue";
import AppIcon from "../ui/AppIcon.vue";
import { products, findProduct } from "../../data/products";

const route = useRoute();
const formRef = ref(null);
const submitted = ref(false);

const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);

const form = reactive({
  name: "",
  phone: "",
  email: "",
  product: products[0].slug,
  quantity: 1,
  area: "",
  date: "",
  address: "",
  notes: "",
});

const selectedProduct = computed(
  () => findProduct(form.product) || products[0]
);

watch(
  () => route.query.product,
  (slug) => {
    if (slug && findProduct(String(slug))) {
      form.product = String(slug);
    }
  },
  { immediate: true }
);

const whatsappUrl = computed(() => {
  const lines = [
    "Hello Aqualina, I would like to place an order.",
    "",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    form.email ? `Email: ${form.email}` : null,
    `Product: ${selectedProduct.value.name}`,
    `Quantity: ${form.quantity}`,
    `Delivery area: ${form.area}`,
    `Delivery address: ${form.address}`,
    form.date ? `Preferred date: ${form.date}` : null,
    form.notes ? `Notes: ${form.notes}` : null,
    "",
    "Please confirm availability, pricing and delivery.",
  ].filter(Boolean);

  return `https://wa.me/254780818238?text=${encodeURIComponent(lines.join("\n"))}`;
});

function submitOrder() {
  if (!formRef.value?.reportValidity()) return;

  submitted.value = true;

  const link = document.createElement("a");
  link.href = whatsappUrl.value;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

const steps = [
  {
    title: "We confirm your details",
    description:
      "Our team reviews the products, delivery location and preferred date, then confirms availability and pricing.",
    icon: "check",
  },
  {
    title: "We prepare your water",
    description:
      "Your order is prepared and handled with care, ready for dispatch to your home, office or event.",
    icon: "package",
  },
  {
    title: "Delivered to your door",
    description:
      "We deliver to the agreed address and keep you informed if anything changes along the way.",
    icon: "truck",
  },
];
</script>
