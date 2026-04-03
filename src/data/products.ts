import type { Product } from "@/types/store";

export const products: Product[] = [
  {
    id: "matcha-basque",
    name: "Matcha Basque",
    category: "Basque Cheesecake",
    image: "/images/dessert-matcha-basque.svg",
    priceHKD: 68,
    priceCNY: 62,
    description:
      "A balanced blend of gently bitter matcha and creamy dairy notes with a soft, dense texture for guests who prefer lower sweetness.",
    tags: ["Lower Sugar", "Best Seller", "Afternoon Tea Pick"],
    stockLabel: "In stock today",
  },
  {
    id: "berry-mille-crepe",
    name: "Berry Mille Crepe",
    category: "Mille Crepe",
    image: "/images/dessert-berry-mille-crepe.svg",
    priceHKD: 72,
    priceCNY: 66,
    description:
      "Layered crepes with berries and cream for a bright sweet-tart finish that works beautifully for sharing and celebrations.",
    tags: ["Seasonal", "Fruit Forward", "Photo Favorite"],
    stockLabel: "Limited stock",
  },
  {
    id: "dark-choco-tart",
    name: "Dark Choco Tart",
    category: "Chocolate Tart",
    image: "/images/dessert-dark-choco-tart.svg",
    priceHKD: 58,
    priceCNY: 53,
    description:
      "A rich 70% dark chocolate tart with a deep cocoa profile that pairs well with an Americano or latte and stays on the core menu.",
    tags: ["Rich Cocoa", "Signature Classic", "Gift Box Friendly"],
    stockLabel: "In stock today",
  },
  {
    id: "seasonal-gift-box",
    name: "Seasonal Gift Box",
    category: "Holiday Gift Box",
    image: "/images/dessert-seasonal-gift-box.svg",
    priceHKD: 228,
    priceCNY: 208,
    description:
      "A festive limited-edition set with six mini desserts, with optional greeting cards, gift bags, and advance in-store reservation.",
    tags: ["Holiday Special", "Great for Gifting", "Party Favorite"],
    stockLabel: "Pre-order required",
  },
];
