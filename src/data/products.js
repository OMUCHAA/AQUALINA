import premiumImage from "../assets/premium.webp";
import refillsImage from "../assets/refills.webp";
import emptyBottlesImage from "../assets/empty.webp";
import plainBottlesImage from "../assets/plains.webp";

export const products = [
  {
    slug: "premium-water-supply",
    name: "Premium Fresh Water Supply",
    shortName: "Premium water",
    category: "Bottled water",
    description:
      "Classic Aqualina-branded bottled water, packaged and delivered for homes, offices, hotels and events. Clean, crisp and consistently refreshing.",
    image: premiumImage,
    alt: "Aqualina branded bottled drinking water with a delivery truck and water dispenser",
    sizes: ["300ml", "500ml", "1.5L", "5L"],
    badge: "Most popular",
    icon: "droplet",
  },
  {
    slug: "water-refills",
    name: "Fresh Water Refills",
    shortName: "Water refills",
    category: "Refills",
    description:
      "Bring your own reusable container and refill with clean drinking water. Ideal for 10-litre bottles and 20-litre jerrycans at home or work.",
    image: refillsImage,
    alt: "Fresh drinking water refill dispenser filling a reusable water container",
    sizes: ["10L", "20L"],
    badge: "Great value",
    icon: "refresh",
  },
  {
    slug: "empty-water-bottles",
    name: "Empty Water Bottles",
    shortName: "Empty bottles",
    category: "Packaging",
    description:
      "Single-use PET bottles from 300ml and 500ml up to 1.5L, 5L and 10L kitchen jars, supplied in bulk for packaging lines and retail use.",
    image: emptyBottlesImage,
    alt: "Clear empty PET water bottles arranged for bulk supply",
    sizes: ["300ml – 10L"],
    badge: "Bulk supply",
    icon: "package",
  },
  {
    slug: "plain-bottled-water",
    name: "Plain Bottled Fresh Water",
    shortName: "Plain bottled water",
    category: "Bottled water",
    description:
      "A straightforward, refreshing bottled water option that sits comfortably between everyday refill stations and premium luxury waters.",
    image: plainBottlesImage,
    alt: "Plain bottled fresh drinking water bottle with a clean blue label",
    sizes: ["500ml", "1.5L"],
    badge: "Everyday favourite",
    icon: "cup",
  },
];

export function findProduct(slug) {
  return products.find((product) => product.slug === slug);
}
