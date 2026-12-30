import type { Message, Product, Settings } from "../types";

/* Noor Computers catalog — products & prices from the shop's Odoo store (₹). */

export const SEED_PRODUCTS: Product[] = [
  {
    id: "nc-50", name: "HP Spectre x360 13 Intel Core i7 8th Generation", brand: "HP", category: "Premium",
    price: 31500, discount: 0, stock: 3, image: "/images/products/hp-spectre-x360.jpg", showCompare: "yes", images: ["/images/products/hp-spectre-x360-a2.jpg", "/images/products/hp-spectre-x360-a3.jpg", "/images/products/hp-spectre-x360-a4.jpg"],
    description: "Premium refurbished HP Spectre x360 13 Intel Core i7 8th Generation, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 8th Generation", ram: "16GB RAM", storage: "256GB SSD", display: "14.0-inch 4K Touchscreen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: true, deal: false,
    createdAt: Date.now() - 86400000 * 1, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-49", name: "Dell XPS 13 \u2013 Intel Core i7 6th Gen Premium Touchscreen Laptop", brand: "Dell", category: "Premium",
    price: 21500, discount: 0, stock: 3, image: "/images/products/dell-xps-13.jpg", compareAtPrice: 25500, showCompare: "no", images: ["/images/products/dell-xps-13-a2.jpg", "/images/products/dell-xps-13-a3.jpg", "/images/products/dell-xps-13-a4.jpg"],
    description: "Premium refurbished Dell XPS 13 \u2013 Intel Core i7 6th Gen Premium Touchscreen Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 6th Generation", ram: "16GB RAM", storage: "256GB SSD", display: "Glass Touchscreen, 4K Ultra HD", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: true, deal: false,
    createdAt: Date.now() - 86400000 * 2, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-48", name: "Dell Latitude 7490 \u2013 Intel Core i7 8th Gen Premium Business Laptop", brand: "Dell", category: "Business",
    price: 25500, discount: 0, stock: 3, image: "/images/products/dell-latitude-7490.jpg", showCompare: "yes", images: ["/images/products/dell-latitude-7490-a2.jpg", "/images/products/dell-latitude-7490-a3.jpg", "/images/products/dell-latitude-7490-a4.jpg"],
    description: "Premium refurbished Dell Latitude 7490 \u2013 Intel Core i7 8th Gen Premium Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 8th Generation", ram: "8GB DDR4 RAM", storage: "256GB NVMe SSD", display: "14-inch IPS Slim Screen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 3, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-47", name: "Dell Latitude 3420 \u2013 Intel Core i5 11th Gen Business Laptop", brand: "Dell", category: "Business",
    price: 29500, discount: 0, stock: 3, image: "/images/products/dell-latitude-3420.jpg", compareAtPrice: 35000, showCompare: "no", images: ["/images/products/dell-latitude-3420-a2.jpg", "/images/products/dell-latitude-3420-a3.jpg", "/images/products/dell-latitude-3420-a4.jpg"],
    description: "Premium refurbished Dell Latitude 3420 \u2013 Intel Core i5 11th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 11th Generation", ram: "8GB DDR4 RAM", storage: "256GB NVMe SSD", display: "14-inch Screen", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 4, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-46", name: "Dell Latitude 3440 \u2013 Intel Core i3 12th Gen Business Laptop", brand: "Dell", category: "Business",
    price: 27500, discount: 0, stock: 3, image: "/images/products/dell-latitude-3440.jpg", showCompare: "yes", images: ["/images/products/dell-latitude-3440-a2.jpg", "/images/products/dell-latitude-3440-a3.jpg", "/images/products/dell-latitude-3440-a4.jpg"],
    description: "Premium refurbished Dell Latitude 3440 \u2013 Intel Core i3 12th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i3 12th Generation (6-Core)", ram: "8GB DDR4 RAM", storage: "256GB NVMe SSD", display: "14-inch Full HD Slim Screen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 5, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-45", name: "Lenovo ThinkPad X1 Tablet \u2013 Intel Core M7 Premium 2-in-1 Touch Laptop", brand: "Lenovo", category: "Premium",
    price: 19500, discount: 0, stock: 3, image: "/images/products/lenovo-thinkpad-x1-tablet.jpg", compareAtPrice: 23000, showCompare: "no", images: ["/images/products/lenovo-thinkpad-x1-tablet-a2.jpg", "/images/products/lenovo-thinkpad-x1-tablet-a3.jpg", "/images/products/lenovo-thinkpad-x1-tablet-a4.jpg"],
    description: "Premium refurbished Lenovo ThinkPad X1 Tablet \u2013 Intel Core M7 Premium 2-in-1 Touch Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core M7", ram: "8GB DDR4 RAM", storage: "256GB SSD", display: "12.5-inch Touchscreen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 6, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-44", name: "Dell Latitude 5320 Touch \u2013 Intel Core i7 11th Gen Premium Business Laptop", brand: "Dell", category: "Business",
    price: 38500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5320.jpg", showCompare: "yes", images: ["/images/products/dell-latitude-5320-a2.jpg", "/images/products/dell-latitude-5320-a3.jpg", "/images/products/dell-latitude-5320-a4.jpg"],
    description: "Premium refurbished Dell Latitude 5320 Touch \u2013 Intel Core i7 11th Gen Premium Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 11th Generation", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", display: "13.3-inch Full HD Touchscreen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: true, deal: false,
    createdAt: Date.now() - 86400000 * 7, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-43", name: "Dell Latitude 3380 \u2013 Intel Core i5 7th Gen Business Laptop", brand: "Dell", category: "Business",
    price: 17500, discount: 0, stock: 3, image: "/images/products/dell-latitude-3380.jpg", compareAtPrice: 20500, showCompare: "no", images: ["/images/products/dell-latitude-3380-a2.jpg", "/images/products/dell-latitude-3380-a3.jpg", "/images/products/dell-latitude-3380-a4.jpg"],
    description: "Premium refurbished Dell Latitude 3380 \u2013 Intel Core i5 7th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 7th Generation", ram: "8GB DDR4 RAM", storage: "256GB SSD", display: "13.5-inch HD Slim Screen", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 8, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-42", name: "HP EliteBook 840 G8 16 / 512", brand: "HP", category: "Business",
    price: 40500, discount: 0, stock: 3, image: "/images/products/hp-elitebook-840-g8.jpg", showCompare: "yes", images: ["/images/products/hp-elitebook-840-g8-a2.jpg", "/images/products/hp-elitebook-840-g8-a3.jpg", "/images/products/hp-elitebook-840-g8-a4.jpg"],
    description: "Premium refurbished HP EliteBook 840 G8 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 11th Generation", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", display: "14.0-inch IPS", keyboard: "Backlit Keyboard", warranty: "Warranty available" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 9, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-41", name: "HP EliteBook 735 / 745 G5 \u2013 AMD Ryzen 5 Pro 16 / 512", brand: "HP", category: "Business",
    price: 34500, discount: 0, stock: 3, image: "/images/products/hp-elitebook-745-g5.jpg", compareAtPrice: 40500, showCompare: "no", images: ["/images/products/hp-elitebook-745-g5-a2.jpg", "/images/products/hp-elitebook-745-g5-a3.jpg", "/images/products/hp-elitebook-745-g5-a4.jpg"],
    description: "Premium refurbished HP EliteBook 735 / 745 G5 \u2013 AMD Ryzen 5 Pro 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "AMD Ryzen 5 Pro", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", gpu: "AMD Radeon Dedicated Graphics (1GB)", display: "14-inch Display", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 10, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-40", name: "Dell Latitude 5580 \u2013 Intel Core i5 6th Gen 16 / 512", brand: "Dell", category: "Business",
    price: 26500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5580.jpg", showCompare: "yes", images: ["/images/products/dell-latitude-5580-a2.jpg", "/images/products/dell-latitude-5580-a3.jpg", "/images/products/dell-latitude-5580-a4.jpg"],
    description: "Premium refurbished Dell Latitude 5580 \u2013 Intel Core i5 6th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 6th Generation", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", display: "15.6-inch Large Screen", keyboard: "Full-Size Numeric Keypad, Backlit", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 11, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-39", name: "Dell Latitude 5401 \u2013 Intel Core i5 9th Gen H-Series 16 / 512", brand: "Dell", category: "Business",
    price: 32500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5401.jpg", compareAtPrice: 38500, showCompare: "no", images: ["/images/products/dell-latitude-5401-a2.jpg", "/images/products/dell-latitude-5401-a3.jpg", "/images/products/dell-latitude-5401-a4.jpg"],
    description: "Premium refurbished Dell Latitude 5401 \u2013 Intel Core i5 9th Gen H-Series 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 9th Generation H-Series", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", display: "14-inch Full HD Slim Screen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 12, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-38", name: "Dell Latitude 3400 \u2013 Intel Core i5 8th Gen 16 / 512", brand: "Dell", category: "Business",
    price: 29500, discount: 0, stock: 3, image: "/images/products/dell-latitude-3400.jpg", showCompare: "yes", images: ["/images/products/dell-latitude-3400-a2.jpg", "/images/products/dell-latitude-3400-a3.jpg", "/images/products/dell-latitude-3400-a4.jpg"],
    description: "Premium refurbished Dell Latitude 3400 \u2013 Intel Core i5 8th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 8th Generation", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", display: "14-inch Screen", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 13, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-36", name: "Dell Latitude 5300 \u2013 Intel Core i7 8th Gen 16 / 512", brand: "Dell", category: "Business",
    price: 34500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5300.jpg", compareAtPrice: 40500, showCompare: "no", images: ["/images/products/dell-latitude-5300-a2.jpg", "/images/products/dell-latitude-5300-a3.jpg", "/images/products/dell-latitude-5300-a4.jpg"],
    description: "Premium refurbished Dell Latitude 5300 \u2013 Intel Core i7 8th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 8th Generation", ram: "16GB RAM", storage: "512GB SSD", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 14, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-35", name: "HP ProBook 440 G8 \u2013 Intel Core i5 11th Gen 16 / 512", brand: "HP", category: "Business",
    price: 41500, discount: 0, stock: 3, image: "/images/products/hp-probook-440-g8-a.jpg", showCompare: "yes", images: ["/images/products/hp-probook-440-g8-a-a2.jpg", "/images/products/hp-probook-440-g8-a-a3.jpg", "/images/products/hp-probook-440-g8-a-a4.jpg"],
    description: "Premium refurbished HP ProBook 440 G8 \u2013 Intel Core i5 11th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 11th Generation", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", display: "14-inch Screen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 15, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-34", name: "Dell Latitude 5400 \u2013 Intel Core i7 8th Gen 16 / 512", brand: "Dell", category: "Business",
    price: 34500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5400-a.jpg", compareAtPrice: 40500, showCompare: "no", images: ["/images/products/dell-latitude-5400-a-a2.jpg", "/images/products/dell-latitude-5400-a-a3.jpg", "/images/products/dell-latitude-5400-a-a4.jpg"],
    description: "Premium refurbished Dell Latitude 5400 \u2013 Intel Core i7 8th Gen 16 / 512, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 8th Generation", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", display: "14-inch Full HD Slim Screen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 16, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-33", name: "HP ZBook Studio 15 G8 \u2013 Intel Core i9 11th Gen 4K Professional Workstation", brand: "HP", category: "Workstation",
    price: 87999, discount: 0, stock: 3, image: "/images/products/hp-zbook-studio-g8.jpg", showCompare: "yes", images: ["/images/products/hp-zbook-studio-g8-a2.jpg", "/images/products/hp-zbook-studio-g8-a3.jpg", "/images/products/hp-zbook-studio-g8-a4.jpg"],
    description: "Premium refurbished HP ZBook Studio 15 G8 \u2013 Intel Core i9 11th Gen 4K Professional Workstation, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i9 11th Generation H-Series", ram: "32GB DDR4 RAM", storage: "512GB NVMe SSD", gpu: "NVIDIA RTX A2000 4GB Dedicated", display: "15.6-inch 4K Slim Display", keyboard: "RGB Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 17, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-32", name: "HP ZBook Studio G6 \u2013 Intel Core i9 9th Gen Professional Workstation", brand: "HP", category: "Workstation",
    price: 55500, discount: 0, stock: 3, image: "/images/products/hp-zbook-studio-g6.jpg", compareAtPrice: 65500, showCompare: "no", images: ["/images/products/hp-zbook-studio-g6-a2.jpg", "/images/products/hp-zbook-studio-g6-a3.jpg", "/images/products/hp-zbook-studio-g6-a4.jpg"],
    description: "Premium refurbished HP ZBook Studio G6 \u2013 Intel Core i9 9th Gen Professional Workstation, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i9 9th Generation", ram: "16GB DDR4 RAM", storage: "512GB NVMe SSD", gpu: "NVIDIA Quadro P1000 4GB Dedicated", display: "15.6-inch IPS Display", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 18, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-31", name: "Dell Latitude 5400 \u2013 Intel Core i7 8th Gen Business Laptop", brand: "Dell", category: "Business",
    price: 26500, discount: 0, stock: 3, image: "/images/products/dell-latitude-5400-b.jpg", showCompare: "yes", images: ["/images/products/dell-latitude-5400-b-a2.jpg", "/images/products/dell-latitude-5400-b-a3.jpg", "/images/products/dell-latitude-5400-b-a4.jpg"],
    description: "Premium refurbished Dell Latitude 5400 \u2013 Intel Core i7 8th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 8th Generation", ram: "8GB DDR4 RAM", storage: "256GB NVMe SSD", display: "14-inch Full HD Slim Screen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 19, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-30", name: "HP ProBook 440 G8 \u2013 Intel Core i5 11th Gen Business Laptop", brand: "HP", category: "Business",
    price: 33500, discount: 0, stock: 3, image: "/images/products/hp-probook-440-g8-b.jpg", compareAtPrice: 39500, showCompare: "no", images: ["/images/products/hp-probook-440-g8-b-a2.jpg", "/images/products/hp-probook-440-g8-b-a3.jpg", "/images/products/hp-probook-440-g8-b-a4.jpg"],
    description: "Premium refurbished HP ProBook 440 G8 \u2013 Intel Core i5 11th Gen Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i5 11th Generation", ram: "8GB DDR4 RAM", storage: "256GB NVMe SSD", display: "14-inch Screen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
    featured: false, deal: false,
    createdAt: Date.now() - 86400000 * 20, updatedAt: Date.now() - 86400000,
  },
  {
    id: "nc-29", name: "HP EliteBook 840 G9 \u2013 Intel Core i7 12th Gen Premium Business Laptop", brand: "HP", category: "Premium",
    price: 55500, discount: 0, stock: 3, image: "/images/products/hp-elitebook-840-g9.jpg", showCompare: "yes", images: ["/images/products/hp-elitebook-840-g9-a2.jpg", "/images/products/hp-elitebook-840-g9-a3.jpg", "/images/products/hp-elitebook-840-g9-a4.jpg"],
    description: "Premium refurbished HP EliteBook 840 G9 \u2013 Intel Core i7 12th Gen Premium Business Laptop, quality-tested at Noor Computers, Kurla, Mumbai. Please call or WhatsApp the shop to confirm current stock and warranty details before ordering.",
    specs: { cpu: "Intel Core i7 12th Generation (10-Core)", ram: "16GB DDR5 RAM", storage: "512GB NVMe SSD", display: "14-inch Full HD Slim Screen", keyboard: "Backlit Keyboard", warranty: "30-day testing guarantee" },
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
  adminPassword: "NoorComputers.S",
  bankTitle: "",
  bankAccount: "",
  jazzcashNumber: "",
  tickerText:
    "Quality-checked laptops in Kurla, Mumbai | Call or WhatsApp: +91 84548 04048 | Rated 4.9★ by customers on Google",
  budgetMax: 90000,
  lowStockThreshold: 4,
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
