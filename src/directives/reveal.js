let observer;

function getObserver() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }

  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      }
    );
  }

  return observer;
}

export default {
  beforeMount(el, binding) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    el.classList.add("reveal");

    if (typeof binding.value === "number") {
      el.style.setProperty("--reveal-delay", `${binding.value}ms`);
    }

    const instance = getObserver();

    if (!instance) {
      el.classList.add("is-visible");
      return;
    }

    instance.observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
};
