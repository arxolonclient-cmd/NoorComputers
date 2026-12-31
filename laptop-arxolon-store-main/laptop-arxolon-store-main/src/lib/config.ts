import { getSettings } from "../api/store";
import type { Product } from "../types";

/**
 * Build-to-size pricing (client video 2026-12-31):
 * RAM ladder  8GB = +0, 16GB = +ram16UpgradePrice (default ₹4,000)
 * SSD ladder 128GB = +0, 256GB = +storage256UpgradePrice (default ₹2,500),
 *            512GB = 256 step + storage512UpgradePrice (default ₹3,500)
 * The listed price already includes the laptop's own RAM/storage, so the
 * price change is ladder(chosen) - ladder(listed). All steps are editable
 * in Admin > Settings.
 */
export interface ConfigChoice {
  ram: number; // GB
  storage: number; // GB
  extra: number; // ₹ added to listed sale price (can be negative on downgrade)
  label: string; // "16GB RAM · 512GB SSD"
  key: string; // cart identity suffix
}

const num = (v: unknown, fallback: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 ? n : fallback;
};

export function configPrices() {
  const s = getSettings();
  return {
    ram16: num(s.ram16UpgradePrice, 4000),
    storage256: num(s.storage256UpgradePrice, 2500),
    storage512Step: num(s.storage512UpgradePrice, 3500),
    codFee: num(s.codBookingFee, 890),
  };
}

export function parseGB(text?: string): number | null {
  if (!text) return null;
  const tb = text.match(/(\d+(?:\.\d+)?)\s*TB/i);
  if (tb) return Math.round(parseFloat(tb[1]) * 1024);
  const gb = text.match(/(\d+)\s*GB/i);
  return gb ? parseInt(gb[1], 10) : null;
}

const ramLadder = (gb: number, p = configPrices()) => (gb >= 16 ? p.ram16 : 0);
const storageLadder = (gb: number, p = configPrices()) =>
  gb >= 512 ? p.storage256 + p.storage512Step : gb >= 256 ? p.storage256 : 0;

export function ramOptions(product: Product): number[] {
  const base = parseGB(product.specs.ram);
  if (base === null || base > 16) return base ? [base] : [];
  return [8, 16];
}

export function storageOptions(product: Product): number[] {
  const base = parseGB(product.specs.storage);
  if (base === null || base > 512) return base ? [base] : [];
  return [128, 256, 512];
}

export function baseConfig(product: Product): { ram: number; storage: number } {
  return {
    ram: parseGB(product.specs.ram) ?? 8,
    storage: parseGB(product.specs.storage) ?? 256,
  };
}

export function makeConfig(product: Product, ram: number, storage: number): ConfigChoice {
  const base = baseConfig(product);
  const p = configPrices();
  const extra =
    ramLadder(ram, p) - ramLadder(base.ram, p) +
    (storageLadder(storage, p) - storageLadder(base.storage, p));
  return {
    ram,
    storage,
    extra,
    label: `${ram}GB RAM · ${storage}GB SSD`,
    key: `${ram}-${storage}`,
  };
}

/** Extra ₹ for one option versus the listed spec (for option chips). */
export function ramDelta(product: Product, ram: number): number {
  const p = configPrices();
  return ramLadder(ram, p) - ramLadder(baseConfig(product).ram, p);
}
export function storageDelta(product: Product, storage: number): number {
  const p = configPrices();
  return storageLadder(storage, p) - storageLadder(baseConfig(product).storage, p);
}
