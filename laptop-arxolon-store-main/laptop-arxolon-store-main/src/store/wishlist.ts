import { create } from "zustand";
import { persist } from "zustand/middleware";

/* Wishlist + Compare: new public-only state for the sample-style rebuild.
   Separate storage keys; no Admin/data keys are touched. */

interface IdListState {
  ids: string[];
  toggle: (id: string) => boolean;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
}

function makeIdList(storageKey: string, max?: number) {
  return create<IdListState>()(
    persist(
      (set, get) => ({
        ids: [],
        toggle: (id) => {
          const { ids } = get();
          if (ids.includes(id)) {
            set({ ids: ids.filter((x) => x !== id) });
            return false;
          }
          const next = max && ids.length >= max ? [...ids.slice(1), id] : [...ids, id];
          set({ ids: next });
          return true;
        },
        remove: (id) => set({ ids: get().ids.filter((x) => x !== id) }),
        clear: () => set({ ids: [] }),
        has: (id) => get().ids.includes(id),
      }),
      { name: storageKey }
    )
  );
}

export const useWishlist = makeIdList("noorcomputers:wishlist");
export const useCompare = makeIdList("noorcomputers:compare", 3);

/* Recently viewed (for "Continue looking" on Home) */
interface RecentState {
  ids: string[];
  push: (id: string) => void;
}

export const useRecent = create<RecentState>()(
  persist(
    (set, get) => ({
      ids: [],
      push: (id) =>
        set({ ids: [id, ...get().ids.filter((x) => x !== id)].slice(0, 8) }),
    }),
    { name: "noorcomputers:recent" }
  )
);
