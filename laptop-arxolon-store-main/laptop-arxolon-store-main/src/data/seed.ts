import type { Message, Product, Settings } from "../types";

/* Noor Computers catalog — products & prices from the shop's Odoo store (₹). */

export const SEED_PRODUCTS: Product[] = [
  {
    id: "nc-50", name: "HP Spectre x360 13 Intel Core i7 8th Generation", brand: "HP", category: "Premium",
    price: 31500, discount: 0, stock: 3, image: "/images/products/hp-spectre-x360.jpg",
    description: "Premium refurbished HP Spectre x360 13 Intel Core i7 8th Generation, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 (8th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: true, deal: false,
    createdAt: Date.now() - 86400000 * 1, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-49", name: "Dell XPS 13 \u2013 Intel Core i7 6th Gen Premium Touchscreen Laptop", brand: "Dell", category: "Premium",
    price: 21500, discount: 0, stock: 3, image: "/images/products/dell-xps-13.jpg",
    description: "Premium refurbished Dell XPS 13 \u2013 Intel Core i7 6th Gen Premium Touchscreen Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 (6th Gen)", display: "Touchscreen display", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: true, deal: false,
    createdAt: Date.now() - 86400000 * 2, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-48", name: "Dell Latitude 7490 \u2013 Intel Core i7 8th Gen Premium Business Laptop", brand: "Dell", category: "Business",
    price: 25500, discount: 0, stock: 3, image: "/images/products/dell-latitude-7490.jpg",
    description: "Premium refurbished Dell Latitude 7490 \u2013 Intel Core i7 8th Gen Premium Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 (8th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 3, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-47", name: "Dell Latitude 3420 \u2013 Intel Core i5 11th Gen Business Laptop", brand: "Dell", category: "Business",
    price: 29500, discount: 0, stock: 3, image: "/images/products/dell-latitude-3420.jpg",
    description: "Premium refurbished Dell Latitude 3420 \u2013 Intel Core i5 11th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 (11th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 4, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-46", name: "Dell Latitude 3440 \u2013 Intel Core i3 12th Gen Business Laptop", brand: "Dell", category: "Business",
    price: 27500, discount: 0, stock: 3, image: "/images/products/dell-latitude-3440.jpg",
    description: "Premium refurbished Dell Latitude 3440 \u2013 Intel Core i3 12th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i3 (12th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 5, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-45", name: "Lenovo ThinkPad X1 Tablet \u2013 Intel Core M7 Premium 2-in-1 Touch Laptop", brand: "Lenovo", category: "Premium",
    price: 19500, discount: 0, stock: 3, image: "/images/products/lenovo-thinkpad-x1-tablet.jpg",
    description: "Premium refurbished Lenovo ThinkPad X1 Tablet \u2013 Intel Core M7 Premium 2-in-1 Touch Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core M7", display: "Touch display", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 6, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-44", name: "Dell Latitude 5320 Touch \u2013 Intel Core i7 11th Gen Premium Business Laptop", brand: "Dell", category: "Business",
    price: 38500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5320.jpg",
    description: "Premium refurbished Dell Latitude 5320 Touch \u2013 Intel Core i7 11th Gen Premium Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 (11th Gen)", display: "Touch display", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: true, deal: false,
    createdAt: Date.now() - 86400000 * 7, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-43", name: "Dell Latitude 3380 \u2013 Intel Core i5 7th Gen Business Laptop", brand: "Dell", category: "Business",
    price: 17500, discount: 0, stock: 3, image: "/images/products/dell-latitude-3380.jpg",
    description: "Premium refurbished Dell Latitude 3380 \u2013 Intel Core i5 7th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 (7th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 8, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-42", name: "HP EliteBook 840 G8 16 / 512", brand: "HP", category: "Business",
    price: 40500, discount: 0, stock: 3, image: "/images/products/hp-elitebook-840-g8.jpg",
    description: "Premium refurbished HP EliteBook 840 G8 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { ram: "16GB RAM", storage: "512GB SSD", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 9, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-41", name: "HP EliteBook 735 / 745 G5 \u2013 AMD Ryzen 5 Pro 16 / 512", brand: "HP", category: "Business",
    price: 34500, discount: 0, stock: 3, image: "/images/products/hp-elitebook-745-g5.jpg",
    description: "Premium refurbished HP EliteBook 735 / 745 G5 \u2013 AMD Ryzen 5 Pro 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "AMD Ryzen 5 Pro", ram: "16GB RAM", storage: "512GB SSD", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 10, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-40", name: "Dell Latitude 5580 \u2013 Intel Core i5 6th Gen 16 / 512", brand: "Dell", category: "Business",
    price: 26500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5580.jpg",
    description: "Premium refurbished Dell Latitude 5580 \u2013 Intel Core i5 6th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 (6th Gen)", ram: "16GB RAM", storage: "512GB SSD", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 11, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-39", name: "Dell Latitude 5401 \u2013 Intel Core i5 9th Gen H-Series 16 / 512", brand: "Dell", category: "Business",
    price: 32500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5401.jpg",
    description: "Premium refurbished Dell Latitude 5401 \u2013 Intel Core i5 9th Gen H-Series 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 (9th Gen)", ram: "16GB RAM", storage: "512GB SSD", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 12, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-38", name: "Dell Latitude 3400 \u2013 Intel Core i5 8th Gen 16 / 512", brand: "Dell", category: "Business",
    price: 29500, discount: 0, stock: 3, image: "/images/products/dell-latitude-3400.jpg",
    description: "Premium refurbished Dell Latitude 3400 \u2013 Intel Core i5 8th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 (8th Gen)", ram: "16GB RAM", storage: "512GB SSD", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 13, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-36", name: "Dell Latitude 5300 \u2013 Intel Core i7 8th Gen 16 / 512", brand: "Dell", category: "Business",
    price: 34500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5300.jpg",
    description: "Premium refurbished Dell Latitude 5300 \u2013 Intel Core i7 8th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 (8th Gen)", ram: "16GB RAM", storage: "512GB SSD", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 14, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-35", name: "HP ProBook 440 G8 \u2013 Intel Core i5 11th Gen 16 / 512", brand: "HP", category: "Business",
    price: 41500, discount: 0, stock: 3, image: "/images/products/hp-probook-440-g8-a.jpg",
    description: "Premium refurbished HP ProBook 440 G8 \u2013 Intel Core i5 11th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 (11th Gen)", ram: "16GB RAM", storage: "512GB SSD", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 15, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-34", name: "Dell Latitude 5400 \u2013 Intel Core i7 8th Gen 16 / 512", brand: "Dell", category: "Business",
    price: 34500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5400-a.jpg",
    description: "Premium refurbished Dell Latitude 5400 \u2013 Intel Core i7 8th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 (8th Gen)", ram: "16GB RAM", storage: "512GB SSD", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 16, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-33", name: "HP ZBook Studio 15 G8 \u2013 Intel Core i9 11th Gen 4K Professional Workstation", brand: "HP", category: "Workstation",
    price: 87999, discount: 0, stock: 3, image: "/images/products/hp-zbook-studio-g8.jpg",
    description: "Premium refurbished HP ZBook Studio 15 G8 \u2013 Intel Core i9 11th Gen 4K Professional Workstation, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i9 (11th Gen)", display: "4K display", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 17, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-32", name: "HP ZBook Studio G6 \u2013 Intel Core i9 9th Gen Professional Workstation", brand: "HP", category: "Workstation",
    price: 55500, discount: 0, stock: 3, image: "/images/products/hp-zbook-studio-g6.jpg",
    description: "Premium refurbished HP ZBook Studio G6 \u2013 Intel Core i9 9th Gen Professional Workstation, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i9 (9th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 18, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-31", name: "Dell Latitude 5400 \u2013 Intel Core i7 8th Gen Business Laptop", brand: "Dell", category: "Business",
    price: 26500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5400-b.jpg",
    description: "Premium refurbished Dell Latitude 5400 \u2013 Intel Core i7 8th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 (8th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 19, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-30", name: "HP ProBook 440 G8 \u2013 Intel Core i5 11th Gen Business Laptop", brand: "HP", category: "Business",
    price: 33500, discount: 0, stock: 3, image: "/images/products/hp-probook-440-g8-b.jpg",
    description: "Premium refurbished HP ProBook 440 G8 \u2013 Intel Core i5 11th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 (11th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 20, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-29", name: "HP EliteBook 840 G9 \u2013 Intel Core i7 12th Gen Premium Business Laptop", brand: "HP", category: "Premium",
    price: 55500, discount: 0, stock: 3, image: "/images/products/hp-elitebook-840-g9.jpg",
    description: "Premium refurbished HP EliteBook 840 G9 \u2013 Intel Core i7 12th Gen Premium Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 (12th Gen)", warranty: "Warranty available \u2014 confirm duration with the shop" },
    featured: true, deal: false,
    createdAt: Date.now() - 86400000 * 21, updatedAt: Date.now() - 86400000,
  },
];

export const DEFAULT_SETTINGS: Settings = {
  storeName: "Noor Computers",
  tagline: "Premium Refurbished Laptops",
  phone: "+91 84548 04048",
  whatsapp: "+91 84548 04048",
  email: "",
  address: "UGB 70, Phoenix Paragon Plaza, Lal Bahadur Shastri Marg, Kurla West, Mumbai, Maharashtra 400070, India",
  hours: "Opens 11 AM",
  deliveryFee: 0,
  freeDeliveryOver: 0,
  // TODO (Umme): change this placeholder admin password before client delivery.
  adminPassword: "CHANGE-ME-NOOR-ADMIN",
  bankTitle: "",
  bankAccount: "",
  jazzcashNumber: "",
};

export const SEED_MESSAGES: Message[] = [];

// Real highlighted Google reviews for Noor Computers (4.9 stars, 91 reviews).
export const TESTIMONIALS = [
  {
    name: "Google review",
    role: "Noor Computers, Kurla",
    text: "They offer very good prices, excellent product quality, and reliable service.",
    stars: 5,
  },
  {
    name: "Google review",
    role: "Noor Computers, Kurla",
    text: "Very nice laptop at very good price & staff are cooperative.",
    stars: 5,
  },
  {
    name: "Google review",
    role: "Noor Computers, Kurla",
    text: "They offer great deals at competitive prices, with good offers on products.",
    stars: 5,
  },
];

export const BRANDS = ["HP", "Dell", "Lenovo"];

export const CATEGORIES = ["Business", "Premium", "Workstation"];
