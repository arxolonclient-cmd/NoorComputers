import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { listProducts } from "../api/store";
import {
  USE_LABELS,
  matchesUse,
  priceOf,
  processorGroup,
  ramGroup,
  screenGroup,
  storageGroup,
  type UseCase,
} from "../lib/publicFilters";
import ProductCard from "../components/ProductCard";

/**
 * Simple listing: title + count, quick chips, Filter & sort sheet,
 * 2-column product grid on mobile.
 */

type SortKey = "popular" | "price-low" | "price-high" | "newest";

const SORTS: Array<[SortKey, string]> = [
  ["popular", "Most popular"],
  ["price-low", "Price: low to high"],
  ["price-high", "Price: high to low"],
  ["newest", "Newest first"],
];

export function Shop() {
  const [params, setParams] = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const products = useMemo(() => listProducts(), []);

  const q = params.get("q") ?? "";
  const use = params.get("use") ?? "";
  const category = params.get("category") ?? "";
  const sort = (params.get("sort") as SortKey) || "popular";
  const min = Number(params.get("min") ?? 0) || 0;
  const max = Number(params.get("max") ?? 0) || Infinity;
  const brands = params.getAll("brand");
  const cpus = params.getAll("cpu");
  const rams = params.getAll("ram");
  const storages = params.getAll("storage");
  const screens = params.getAll("screen");

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value === null) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const toggleMulti = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    const current = next.getAll(key);
    next.delete(key);
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updated.forEach((v) => next.append(key, v));
    setParams(next, { replace: true });
  };

  const clearAll = () => setParams(new URLSearchParams(), { replace: true });

  const results = useMemo(() => {
    let items = [...products];
    if (q) {
      const needle = q.toLowerCase();
      items = items.filter((p) =>
        [p.name, p.brand, p.category, p.specs.cpu ?? "", p.specs.ram ?? ""]
          .join(" ")
          .toLowerCase()
          .includes(needle)
      );
    }
    if (use) items = items.filter((p) => matchesUse(p, use));
    if (category) items = items.filter((p) => p.category === category);
    if (brands.length) items = items.filter((p) => brands.includes(p.brand));
    if (cpus.length) items = items.filter((p) => cpus.includes(processorGroup(p)));
    if (rams.length) items = items.filter((p) => rams.includes(ramGroup(p)));
    if (storages.length) items = items.filter((p) => storages.includes(storageGroup(p)));
    if (screens.length) items = items.filter((p) => screens.includes(screenGroup(p)));
    items = items.filter((p) => priceOf(p) >= min && priceOf(p) <= max);
    switch (sort) {
      case "price-low":
        items.sort((a, b) => priceOf(a) - priceOf(b));
        break;
      case "price-high":
        items.sort((a, b) => priceOf(b) - priceOf(a));
        break;
      case "newest":
        items.sort((a, b) => b.createdAt - a.createdAt);
        break;
      default:
        items.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || priceOf(a) - priceOf(b));
    }
    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, params.toString()]);

  const title = q
    ? `Results for “${q}”`
    : use && use in USE_LABELS
      ? USE_LABELS[use as UseCase]
      : category
        ? `${category} laptops`
        : "All laptops";

  const quickChips: Array<[string, string, boolean]> = [
    ["All laptops", "/shop", !use && !category && !q],
    ["Student", "/shop?use=student", use === "student"],
    ["Office", "/shop?use=office", use === "office"],
    ["Coding", "/shop?use=coding", use === "coding"],
    ["Under ₹25,000", "/shop?max=25000", max === 25000],
    ["Under ₹30,000", "/shop?max=30000", max === 30000],
    ["Core i7", "/shop?cpu=Core%20i7", cpus.includes("Core i7")],
    ["12th Gen", "/shop?q=12th", q === "12th"],
    ["Touchscreen", "/shop?q=touch", q === "touch"],
    ["Rental", "/rental", false],
    ["HP", "/shop?brand=HP", brands.includes("HP")],
    ["Dell", "/shop?brand=Dell", brands.includes("Dell")],
    ["Lenovo", "/shop?brand=Lenovo", brands.includes("Lenovo")],
  ];

  const groups: Array<{
    label: string;
    key: string;
    options: string[];
    selected: string[];
  }> = [
    { label: "Brand", key: "brand", options: ["HP", "Dell", "Lenovo"], selected: brands },
    {
      label: "Processor",
      key: "cpu",
      options: ["Core i3", "Core i5", "Core i7", "Core i9", "Ryzen"],
      selected: cpus,
    },
    { label: "RAM", key: "ram", options: ["8GB RAM", "16GB RAM", "32GB RAM"], selected: rams },
    {
      label: "Storage",
      key: "storage",
      options: ["256GB storage", "512GB storage", "1TB storage"],
      selected: storages,
    },
    {
      label: "Screen size",
      key: "screen",
      options: ["13 inch & below", "14 inch", "15 inch & above"],
      selected: screens,
    },
  ];

  return (
    <div className="bg-[#F6F7FA]">
      <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        {/* Right padding leaves room for the docked WhatsApp button */}
        <h1 className="pr-14 text-[26px] font-extrabold leading-tight text-ink md:pr-0">{title}</h1>
        <p className="mt-1 pr-14 text-[14px] text-ink/60 md:pr-0">
          Browse Dell, HP and Lenovo laptops — all 25-point tested with a 1-year warranty and delivery across India. {results.length} {results.length === 1 ? "laptop" : "laptops"} in stock
        </p>

        {/* Quick chips + filter button */}
        <div className="no-scrollbar -mx-4 mt-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-bold text-white"
          >
            <SlidersHorizontal size={16} /> Filter &amp; sort
          </button>
          {quickChips.map(([label, to, active]) => (
            <Link
              key={label}
              to={to}
              className={`flex h-11 shrink-0 items-center rounded-full border px-4 text-[14px] font-semibold ${
                active
                  ? "border-accent bg-accent text-white"
                  : "border-ink/15 bg-white text-ink"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {results.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-8 text-center">
            <p className="text-[18px] font-bold text-ink">No laptop found</p>
            <p className="mt-1 text-[14px] text-ink/60">
              Try removing some filters, or call us on +91 84548 04048.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 h-12 rounded-xl bg-accent px-6 text-[15px] font-bold text-white hover:bg-accent-dark"
            >
              See all laptops
            </button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      {/* Filter & sort bottom sheet */}
      {filterOpen && (
        <div className="fixed inset-0 z-[95]" role="dialog" aria-modal="true" aria-label="Filter and sort">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setFilterOpen(false)}
            className="absolute inset-0 bg-ink/50"
          />
          <div className="nc-sheet absolute inset-x-0 bottom-0 mx-auto flex max-h-[88dvh] w-full max-w-xl flex-col rounded-t-3xl bg-white shadow-2xl">
            <div className="px-4 pt-2">
              <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-ink/15" />
              <div className="flex items-center justify-between py-1">
                <p className="text-[18px] font-bold text-ink">Filter &amp; sort</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={clearAll}
                    className="text-[14px] font-bold text-accent-dark underline"
                  >
                    Clear all
                  </button>
                  <button
                    type="button"
                    aria-label="Close filters"
                    onClick={() => setFilterOpen(false)}
                    className="grid h-10 w-10 place-items-center rounded-full bg-[#EEF2F7] text-ink"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-4">
              <p className="mt-2 text-[13px] font-bold uppercase tracking-wide text-ink/50">Sort by</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {SORTS.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={sort === key}
                    onClick={() => setParam("sort", key === "popular" ? null : key)}
                    className={`h-11 rounded-full border px-4 text-[14px] font-semibold ${
                      sort === key
                        ? "border-accent bg-accent text-white"
                        : "border-ink/15 bg-white text-ink"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <p className="mt-5 text-[13px] font-bold uppercase tracking-wide text-ink/50">Price</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    ["Under ₹25,000", null, "25000"],
                    ["₹25,000 – ₹35,000", "25000", "35000"],
                    ["Above ₹35,000", "35000", null],
                    ["Any price", null, null],
                  ] as Array<[string, string | null, string | null]>
                ).map(([label, lo, hi]) => {
                  const active =
                    (lo === null ? min === 0 : min === Number(lo)) &&
                    (hi === null ? max === Infinity : max === Number(hi));
                  return (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        const next = new URLSearchParams(params);
                        if (lo) next.set("min", lo);
                        else next.delete("min");
                        if (hi) next.set("max", hi);
                        else next.delete("max");
                        setParams(next, { replace: true });
                      }}
                      className={`h-11 rounded-full border px-4 text-[14px] font-semibold ${
                        active
                          ? "border-accent bg-accent text-white"
                          : "border-ink/15 bg-white text-ink"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-5 text-[13px] font-bold uppercase tracking-wide text-ink/50">Usage</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(Object.keys(USE_LABELS) as UseCase[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={use === key}
                    onClick={() => setParam("use", use === key ? null : key)}
                    className={`h-11 rounded-full border px-4 text-[14px] font-semibold ${
                      use === key
                        ? "border-accent bg-accent text-white"
                        : "border-ink/15 bg-white text-ink"
                    }`}
                  >
                    {USE_LABELS[key]}
                  </button>
                ))}
              </div>

              {groups.map(({ label, key, options, selected }) => (
                <div key={key}>
                  <p className="mt-5 text-[13px] font-bold uppercase tracking-wide text-ink/50">
                    {label}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {options.map((option) => {
                      const active = selected.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleMulti(key, option)}
                          className={`h-11 rounded-full border px-4 text-[14px] font-semibold ${
                            active
                              ? "border-accent bg-accent text-white"
                              : "border-ink/15 bg-white text-ink"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-ink/10 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                className="h-[52px] w-full rounded-xl bg-accent text-[16px] font-bold text-white hover:bg-accent-dark"
              >
                Show {results.length} laptops
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Shop;
