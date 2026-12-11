export const SITE_URL = "https://aqualina.co.ke";
export const SITE_NAME = "Aqualina Water";
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

function ensureMeta(attribute, key) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  return element;
}

function ensureLink(rel) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  return element;
}

function buildBreadcrumbs(path, label) {
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: `${SITE_URL}/`,
    },
  ];

  if (path !== "/") {
    if (path.startsWith("/blog/")) {
      items.push({
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      });
      items.push({
        "@type": "ListItem",
        position: 3,
        name: label,
        item: `${SITE_URL}${path}`,
      });
    } else {
      items.push({
        "@type": "ListItem",
        position: 2,
        name: label,
        item: `${SITE_URL}${path}`,
      });
    }
  }

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

function setRouteSchema(schema) {
  let script = document.getElementById("route-schema");

  if (!schema) {
    script?.remove();
    return;
  }

  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "route-schema";
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(schema);
}

export function applySeo({
  title,
  description,
  path = "/",
  image = DEFAULT_IMAGE,
  type = "website",
  robots = "index, follow, max-image-preview:large",
  label = title,
  jsonLd = [],
}) {
  const url = `${SITE_URL}${path}`;

  document.title = title;

  ensureMeta("name", "description").setAttribute("content", description);
  ensureMeta("name", "robots").setAttribute("content", robots);
  ensureMeta("property", "og:type").setAttribute("content", type);
  ensureMeta("property", "og:site_name").setAttribute("content", SITE_NAME);
  ensureMeta("property", "og:locale").setAttribute("content", "en_KE");
  ensureMeta("property", "og:title").setAttribute("content", title);
  ensureMeta("property", "og:description").setAttribute("content", description);
  ensureMeta("property", "og:url").setAttribute("content", url);
  ensureMeta("property", "og:image").setAttribute("content", image);
  ensureMeta("property", "og:image:width").setAttribute("content", "1200");
  ensureMeta("property", "og:image:height").setAttribute("content", "630");
  ensureMeta("property", "og:image:alt").setAttribute(
    "content",
    "Aqualina purified drinking water bottles and delivery truck"
  );
  ensureMeta("name", "twitter:card").setAttribute("content", "summary_large_image");
  ensureMeta("name", "twitter:title").setAttribute("content", title);
  ensureMeta("name", "twitter:description").setAttribute("content", description);
  ensureMeta("name", "twitter:image").setAttribute("content", image);

  ensureLink("canonical").setAttribute("href", url);

  const schemas = Array.isArray(jsonLd) ? [...jsonLd] : [jsonLd].filter(Boolean);
  schemas.push(buildBreadcrumbs(path, label));

  setRouteSchema(schemas.length === 1 ? schemas[0] : { "@context": "https://schema.org", "@graph": schemas });
}
