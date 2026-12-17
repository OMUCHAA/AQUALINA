const FADE_DURATION = 750;

const FALLBACK_IMAGE = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#e0f2fe"/>
        <stop offset="1" stop-color="#bae6fd"/>
      </linearGradient>
      <linearGradient id="drop" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#7dd3fc"/>
        <stop offset="1" stop-color="#0ea5e9"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#bg)"/>
    <circle cx="180" cy="150" r="110" fill="#ffffff" opacity=".24"/>
    <circle cx="1040" cy="660" r="160" fill="#ffffff" opacity=".18"/>
    <path d="M600 244c-66 90-124 160-124 238a124 124 0 0 0 248 0c0-78-58-148-124-238Z" fill="url(#drop)"/>
    <path d="M558 470c0 37 20 67 48 80-41 2-77-28-77-71 0-24 13-49 30-71 0 24 0 43 0 62Z" fill="#ffffff" opacity=".35"/>
    <text x="600" y="682" text-anchor="middle" font-family="Poppins, Montserrat, Arial, sans-serif" font-size="58" font-weight="600" letter-spacing="2" fill="#0c4a6e" opacity=".7">Aqualina</text>
  </svg>`
)}`;

const states = new WeakMap();

function clearTimer(state) {
  if (state.timer) {
    window.clearTimeout(state.timer);
    state.timer = null;
  }
}

function showLoaded(el, state) {
  if (state.fallbackApplied) return;

  state.loaded = true;
  clearTimer(state);
  el.classList.remove("img-error");
  el.classList.add("img-loaded");

  state.timer = window.setTimeout(() => {
    el.classList.remove("img-loading", "img-loaded");
    state.timer = null;
  }, FADE_DURATION);
}

function showFallback(el, state) {
  clearTimer(state);
  state.loaded = false;
  state.fallbackApplied = true;

  el.classList.remove("img-loading", "img-loaded");
  el.classList.add("img-error");

  // Make sure the authored <picture> sources cannot override the fallback.
  const picture = el.closest("picture");
  if (picture) {
    picture.querySelectorAll("source").forEach((source) => source.remove());
  }

  el.removeAttribute("srcset");
  el.removeAttribute("sizes");
  el.setAttribute("src", FALLBACK_IMAGE);
  state.src = FALLBACK_IMAGE;
}

function prepare(el, state) {
  clearTimer(state);
  state.fallbackApplied = false;
  state.loaded = false;
  el.classList.remove("img-loaded", "img-error");
  el.classList.add("img-loading");
}

export default {
  created(el, binding) {
    if (!(el instanceof HTMLImageElement)) return;

    const state = {
      src: el.getAttribute("src"),
      loaded: false,
      fallbackApplied: false,
      timer: null,
      onLoad: null,
      onError: null,
    };

    states.set(el, state);

    if (binding.modifiers.quiet) {
      el.classList.add("img-loading-quiet");
    }

    if (!el.getAttribute("decoding")) {
      el.setAttribute("decoding", "async");
    }

    prepare(el, state);

    state.onLoad = () => showLoaded(el, state);
    state.onError = () => {
      if (state.fallbackApplied) return;
      showFallback(el, state);
    };

    el.addEventListener("load", state.onLoad);
    el.addEventListener("error", state.onError);
  },

  mounted(el) {
    const state = states.get(el);
    if (!state) return;

    // Preserve any authored opacity (for example an intentionally faded
    // decorative image) at the end of the reveal animation.
    const targetOpacity = Number.parseFloat(window.getComputedStyle(el).opacity);
    if (Number.isFinite(targetOpacity)) {
      el.style.setProperty("--img-target-opacity", String(targetOpacity));
    }

    if (el.complete && el.naturalWidth > 0) {
      showLoaded(el, state);
    }
  },

  updated(el) {
    const state = states.get(el);
    const src = el.getAttribute("src");

    if (!state || !src || src === state.src) return;

    state.src = src;
    prepare(el, state);

    if (el.complete && el.naturalWidth > 0) {
      showLoaded(el, state);
    }
  },

  unmounted(el) {
    const state = states.get(el);
    if (!state) return;

    clearTimer(state);
    el.removeEventListener("load", state.onLoad);
    el.removeEventListener("error", state.onError);
    states.delete(el);
  },
};
