import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../types";
import { salePriceOf } from "../lib/format";
import { baseConfig, makeConfig, type ConfigChoice } from "../lib/config";

export interface CartItem {
  /** productId + chosen config, so two configs of one laptop stay separate */
  itemKey: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  salePrice: number;
  qty: number;
  stock: number;
  configLabel: string;
}

interface CartState {
  items: CartItem[];
  add: (product: Product, qty?: number, config?: ConfigChoice) => { ok: boolean; message: string };
  setQty: (itemKey: string, qty: number) => void;
  remove: (itemKey: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      add: (product, qty = 1, config) => {
        const base = baseConfig(product);
        const chosen = config ?? makeConfig(product, base.ram, base.storage);
        const salePrice = salePriceOf(product.price, product.discount) + chosen.extra;
        const itemKey = `${product.id}:${chosen.key}`;
        const existing = get().items.find((i) => i.itemKey === itemKey);
        // Stock is shared across configs of the same laptop.
        const sameProductQty = get()
          .items.filter((i) => i.productId === product.id)
          .reduce((sum, i) => sum + i.qty, 0);

        if (product.stock <= 0) {
          return { ok: false, message: `"${product.name}" is out of stock.` };
        }
        if (sameProductQty + qty > product.stock) {
          return {
            ok: false,
            message: `Only ${product.stock} unit(s) of "${product.name}" available.`,
          };
        }

        set((state) => ({
          items: existing
            ? state.items.map((i) =>
                i.itemKey === itemKey ? { ...i, qty: i.qty + qty, salePrice } : i
              )
            : [
                ...state.items,
                {
                  itemKey,
                  productId: product.id,
                  name: product.name,
                  image: product.image,
                  price: product.price + chosen.extra,
                  salePrice,
                  qty,
                  stock: product.stock,
                  configLabel: chosen.label,
                },
              ],
        }));
        return { ok: true, message: `"${product.name}" (${chosen.label}) added to cart.` };
      },

      setQty: (itemKey, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.itemKey === itemKey
              ? { ...i, qty: Math.max(1, Math.min(qty, i.stock)) }
              : i
          ),
        })),

      remove: (itemKey) =>
        set((state) => ({
          items: state.items.filter((i) => i.itemKey !== itemKey),
        })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "noorcomputers:v2:cart",
      // Older saved carts have no itemKey/configLabel — fill them in.
      merge: (persisted, current) => {
        const saved = (persisted as { items?: Array<Partial<CartItem>> })?.items ?? [];
        return {
          ...current,
          items: saved.map((i) => ({
            itemKey: i.itemKey ?? `${i.productId}:base`,
            configLabel: i.configLabel ?? "",
            ...i,
          })) as CartItem[],
        };
      },
    }
  )
);

export const cartCount = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.qty, 0);

export const cartSubtotal = (items: CartItem[]) =>
  items.reduce((sum, i) => sum + i.salePrice * i.qty, 0);
