import { createWebHistory, createRouter } from "vue-router";
import { findPost } from "./data/posts";
import { faqJsonLd } from "./data/faqs";
import { applySeo, SITE_URL } from "./lib/seo";

const Home = () => import("./components/pages/Home.vue");
const About = () => import("./components/pages/About.vue");
const Blog = () => import("./components/pages/Blog.vue");
const BlogPost = () => import("./components/pages/BlogPost.vue");
const Contact = () => import("./components/pages/Contact.vue");
const Faqs = () => import("./components/pages/Faqs.vue");
const Order = () => import("./components/pages/Order.vue");
const Products = () => import("./components/pages/Products.vue");
const NotFound = () => import("./components/pages/NotFound.vue");

const defaultDescription =
  "Aqualina delivers pure, safe and refreshing bottled drinking water, refills, dispensers and bulk water supply to homes, offices and businesses across Nairobi, Kenya.";

const routes = [
  {
    component: Home,
    name: "Home",
    path: "/",
    meta: {
      seo: {
        title: "Aqualina Water | Premium Bottled Drinking Water in Nairobi, Kenya",
        description: defaultDescription,
        path: "/",
        label: "Home",
      },
    },
  },
  {
    component: About,
    name: "About",
    path: "/about",
    meta: {
      seo: {
        title: "About Aqualina Water | Purified Drinking Water Supplier in Kenya",
        description:
          "Learn about Aqualina's mission to deliver pure, safe and refreshing bottled drinking water to homes, offices and businesses across Nairobi and Kenya.",
        path: "/about",
        label: "About Us",
      },
    },
  },
  {
    component: Products,
    name: "Products",
    path: "/products",
    meta: {
      seo: {
        title: "Bottled Water Products & Services | Aqualina Water Kenya",
        description:
          "Explore Aqualina bottled drinking water, water refills, empty bottles, dispensers and bulk water supply for homes, offices and events in Nairobi, Kenya.",
        path: "/products",
        label: "Products & Services",
      },
    },
  },
  {
    component: Order,
    name: "Order",
    path: "/order",
    meta: {
      seo: {
        title: "Order Bottled Water Online | Aqualina Water Delivery Nairobi",
        description:
          "Order purified bottled drinking water or refills from Aqualina. Send your order via WhatsApp and our Nairobi team will confirm availability, pricing and delivery.",
        path: "/order",
        label: "Order Water",
      },
    },
  },
  {
    component: Faqs,
    name: "Faqs",
    path: "/faqs",
    meta: {
      seo: {
        title: "FAQs | Aqualina Water Delivery, Refills & Dispensers",
        description:
          "Answers about Aqualina water delivery areas, bottle sizes, dispenser servicing, order placement and water quality. Get help from our Nairobi team.",
        path: "/faqs",
        label: "Frequently Asked Questions",
        jsonLd: [faqJsonLd],
      },
    },
  },
  {
    component: Blog,
    name: "Blog",
    path: "/blog",
    meta: {
      seo: {
        title: "Water Insights & News | Aqualina Water Blog",
        description:
          "Practical tips on water quality, office hydration and choosing water dispensers from Aqualina, a bottled drinking water supplier in Nairobi, Kenya.",
        path: "/blog",
        label: "Blog & Updates",
      },
    },
  },
  {
    component: BlogPost,
    name: "BlogPost",
    path: "/blog/:slug",
    props: true,
    meta: {
      seo: (to) => {
        const post = findPost(String(to.params.slug));

        if (!post) {
          return {
            title: "Article Not Found | Aqualina Water Blog",
            description:
              "The article you are looking for could not be found. Browse water quality, hydration and dispenser tips from Aqualina.",
            path: "/blog",
            label: "Article not found",
            robots: "noindex, follow",
          };
        }

        return {
          title: `${post.title} | Aqualina Water Blog`,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          label: post.title,
          type: "article",
          jsonLd: [
            {
              "@context": "https://schema.org",
              "@type": "Article",
              headline: post.title,
              description: post.excerpt,
              datePublished: post.dateISO,
              dateModified: post.dateISO,
              articleSection: post.category,
              author: {
                "@type": "Organization",
                name: "Aqualina Water",
                url: SITE_URL,
              },
              publisher: { "@id": `${SITE_URL}/#business` },
              mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
              image: `${SITE_URL}/og-image.jpg`,
            },
          ],
        };
      },
    },
  },
  {
    component: Contact,
    name: "Contact",
    path: "/contact",
    meta: {
      seo: {
        title: "Contact Aqualina Water | Water Delivery in Nairobi, Kenya",
        description:
          "Talk to Aqualina about bottled water delivery, refills, dispensers and bulk supply. Call +254 780 818 238, email us or send a WhatsApp message.",
        path: "/contact",
        label: "Contact Us",
      },
    },
  },
  {
    component: NotFound,
    name: "NotFound",
    path: "/:pathMatch(.*)*",
    meta: {
      seo: {
        title: "Page Not Found | Aqualina Water",
        description:
          "The page you were looking for could not be found. Explore Aqualina bottled water, refills and water delivery services in Nairobi, Kenya.",
        path: "/404",
        label: "Page Not Found",
        robots: "noindex, follow",
      },
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (savedPosition) {
      return savedPosition;
    }

    if (to.hash) {
      return {
        el: to.hash,
        top: 96,
        behavior: reduceMotion ? "auto" : "smooth",
      };
    }

    // Route changes jump to the top instantly. A smooth scroll from deep in a
    // long page made the new page look blank while the viewport travelled up.
    return { top: 0, left: 0 };
  },
});

router.afterEach((to, from) => {
  const configured = typeof to.meta.seo === "function" ? to.meta.seo(to) : to.meta.seo;

  applySeo(
    configured || {
      title: "Aqualina Water | Premium Bottled Drinking Water",
      description: defaultDescription,
      path: to.path,
      label: "Aqualina Water",
    }
  );

  if (from.name) {
    window.setTimeout(() => {
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }, 60);
  }

  // Keep structured data URLs absolute even if the app is hosted on a preview domain.
  if (configured?.path) {
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `${SITE_URL}${configured.path}`);
  }
});

export default router;
