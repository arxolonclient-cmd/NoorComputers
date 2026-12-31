export interface ProductSpecs {
  cpu?: string;
  ram?: string;
  storage?: string;
  display?: string;
  gpu?: string;
  os?: string;
  battery?: string;
  weight?: string;
  keyboard?: string;
  ports?: string;
  warranty?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  /** Price in ₹ (INR), as listed in the shop */
  price: number;
  /** Discount percentage, 0–90 */
  discount: number;
  /** Units in stock */
  stock: number;
  image: string;
  /** Extra angle images for hover/tap gallery */
  images?: string[];
  /** Old / compare-at price in ₹ shown crossed when showCompare is "no" */
  compareAtPrice?: number;
  /** Manager yes/no: "yes" = direct price only, "no" = crossed old price + new price */
  showCompare?: "yes" | "no";
  description: string;
  specs: ProductSpecs;
  featured?: boolean;
  deal?: boolean;
  rating?: number;
  reviews?: number;
  createdAt: number;
  updatedAt: number;
}

export type OrderStatus =
  | "Pending"
  | "Confirmed"
  | "Packed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  /** Extra angle images for hover/tap gallery */
  images?: string[];
  /** Old / compare-at price in ₹ shown crossed when showCompare is "no" */
  compareAtPrice?: number;
  /** Manager yes/no: "yes" = direct price only, "no" = crossed old price + new price */
  showCompare?: "yes" | "no";
  price: number;
  salePrice: number;
  qty: number;
  /** Chosen build-to-size config, e.g. "16GB RAM · 512GB SSD" */
  configLabel?: string;
}

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
}

export type PaymentMethod = "whatsapp" | "cod" | "full";

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  /** Coupon discount deducted before GST (NOOR1000) */
  discount?: number;
  /** 18% GST on (subtotal - discount) */
  gstAmount?: number;
  deliveryFee: number;
  total: number;
  customer: CustomerInfo;
  paymentMethod: PaymentMethod;
  /** COD: booking/delivery amount to pay in advance (₹890) */
  advanceDue?: number;
  /** COD: amount to pay at home on delivery */
  balanceDue?: number;
  status: OrderStatus;
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: number;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: number;
}

export interface Settings {
  storeName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  deliveryFee: number;
  freeDeliveryOver: number;
  adminPassword: string;
  bankTitle: string;
  bankAccount: string;
  jazzcashNumber: string;
  /** Top blue ticker text; separate rotating messages with | */
  tickerText?: string;
  /** Home budget finder slider maximum (₹) */
  budgetMax?: number;
  /** Stock at or below this number counts as low stock in Admin */
  lowStockThreshold?: number;
  /** Special offer master switch (Admin > Offers) */
  offerEnabled?: boolean;
  /** Show the special-offer popup when the site opens */
  offerPopupEnabled?: boolean;
  /** Popup / hero offer heading, e.g. "New Year gift" */
  offerTitle?: string;
  /** Discount amount in ₹ shown in the offer */
  offerDiscount?: number;
  /** Offer condition line, e.g. Instagram-follow condition */
  offerCondition?: string;
  /** Offer Style 1 (New Year / Instagram style) Yes/No — legacy offer* fields hold its details */
  offerStyle1Enabled?: boolean;
  /** Offer Style 2 (laptop special-offer design) Yes/No */
  offerStyle2Enabled?: boolean;
  offerStyle2Title?: string;
  offerStyle2Headline?: string;
  /** Style 2 discount amount in ₹ (0 = headline only) */
  offerStyle2Discount?: number;
  offerStyle2Condition?: string;
  /** Offer Style 3 (Big discount / percent style) Yes/No */
  offerStyle3Enabled?: boolean;
  offerStyle3Title?: string;
  /** Style 3 percent off, e.g. 20 = 20% OFF */
  offerStyle3Percent?: number;
  /** Style 3 example original price in ₹ shown crossed (0 = hide) */
  offerStyle3OriginalPrice?: number;
  offerStyle3Condition?: string;
  /** Free-accessories band switch */
  accessoriesEnabled?: boolean;
  /** Free-accessories heading */
  accessoriesTitle?: string;
  /** One accessory per line: Name|old price (price optional) */
  accessoriesList?: string;
  /** Extra ₹ for 16GB RAM over 8GB (product page config) */
  ram16UpgradePrice?: number;
  /** Extra ₹ for 256GB SSD over 128GB */
  storage256UpgradePrice?: number;
  /** Extra ₹ for 512GB SSD over 256GB */
  storage512UpgradePrice?: number;
  /** COD booking / delivery charge paid in advance (₹890) */
  codBookingFee?: number;
}

export type EnquiryKind = "sell" | "repair";
export type EnquiryStatus = "New" | "Contacted" | "Done";
export const ENQUIRY_STATUSES: EnquiryStatus[] = ["New", "Contacted", "Done"];

/** Sell / Repair form submission shown in the management portal. */
export interface Enquiry {
  id: string;
  kind: EnquiryKind;
  name: string;
  phone: string;
  brand: string;
  model: string;
  /** Sell: processor generation, e.g. "Core i5 11th Gen" */
  generation?: string;
  /** Sell: price the customer originally bought it for (₹, as typed) */
  boughtPrice?: string;
  /** Sell: approximate price the customer wants (₹, as typed) */
  expectedPrice?: string;
  /** Sell: laptop condition */
  condition?: string;
  /** Repair: what is wrong with the laptop */
  issue?: string;
  /** Repair: in how many days the customer wants it repaired */
  desiredDays?: string;
  details?: string;
  status: EnquiryStatus;
  read: boolean;
  createdAt: number;
  updatedAt: number;
}
