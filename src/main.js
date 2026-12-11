import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./routes";
import reveal from "./directives/reveal";
import imageLoad from "./directives/image-load";

// If a lazy-loaded route chunk fails (usually because a new deployment replaced
// the old hashed files), reload once so the visitor gets the current build
// instead of a blank screen that only a manual refresh fixes.
window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();

  try {
    const key = "aqualina:chunk-reload";
    const lastAttempt = Number(window.sessionStorage.getItem(key) || 0);

    if (Date.now() - lastAttempt < 10000) {
      return;
    }

    window.sessionStorage.setItem(key, String(Date.now()));
  } catch {
    // Storage may be unavailable (private mode); a single reload is still safe.
  }

  window.location.reload();
});

createApp(App)
  .directive("reveal", reveal)
  .directive("image-load", imageLoad)
  .use(router)
  .mount("#app");
