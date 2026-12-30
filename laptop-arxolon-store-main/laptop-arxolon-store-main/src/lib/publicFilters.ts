import type { Product } from "../types";
import { salePriceOf } from "./format";

/* Public listing helpers for the sample-style rebuild.
   Use-case groups are derived only from existing Noor product data. */

export type UseCase = "student" | "office" | "coding";

export const USE_LABELS: Record<UseCase, string> = {
  student: "Student laptops",
  office: "Office laptops",
  coding: "Coding & programming",
};

export function priceOf(p: Product): number {
  return salePriceOf(p.price, p.discount);
}

export function matchesUse(p: Product, use: string): boolean {
  if (use === "student") return priceOf(p) <= 35000;
  if (use === "office") return p.category === "Business";
  if (use === "coding") {
    const ram = parseInt(p.specs.ram ?? "0", 10);
    const cpu = (p.specs.cpu ?? "").toLowerCase();
    return ram >= 16 || cpu.includes("i7") || cpu.includes("i9") || cpu.includes("ryzen");
  }
  return true;
}

export function processorGroup(p: Product): string {
  const cpu = (p.specs.cpu ?? "").toLowerCase();
  if (cpu.includes("i3")) return "Core i3";
  if (cpu.includes("i5")) return "Core i5";
  if (cpu.includes("i7")) return "Core i7";
  if (cpu.includes("i9")) return "Core i9";
  if (cpu.includes("ryzen")) return "Ryzen";
  return "Other";
}

export function ramGroup(p: Product): string {
  const ram = parseInt(p.specs.ram ?? "0", 10);
  if (ram >= 32) return "32GB RAM";
  if (ram >= 16) return "16GB RAM";
  return "8GB RAM";
}

export function storageGroup(p: Product): string {
  const s = (p.specs.storage ?? "").toLowerCase();
  if (s.includes("1tb") || s.includes("1024")) return "1TB storage";
  if (s.includes("512")) return "512GB storage";
  if (s.includes("256")) return "256GB storage";
  return "Other storage";
}

export function screenGroup(p: Product): string {
  const d = p.specs.display ?? "";
  const m = d.match(/(\d{2}(?:\.\d)?)/);
  if (!m) return "Other size";
  const size = parseFloat(m[1]);
  if (size >= 15) return "15 inch & above";
  if (size >= 14) return "14 inch";
  return "13 inch & below";
}
