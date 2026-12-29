import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Filter, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { listBrands, listCategories, listProducts } from "../api/store";
import { cx } from "../lib/format";

type SortKey = "newest" | "price-asc" | "price-desc";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export function Shop() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get("q") ?? "";
  const urlCategory = params.get("category") ?? "";

  const [search, setSearch] = useState(urlQuery);

  // Keep in sync when the header search navigates here with a new ?q=
  useEffect(() => {
    setSearch(urlQuery);
  }, [urlQuery]);
  const [brands, setBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sort, setSort] = useState<SortKey>("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const allBrands = listBrands();
  const allCategories = listCategories();

  const setUrlParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value === null || value === "") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    let items = listProducts();
    const q = search.trim().toLowerCase();

    if (q) {
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (urlCategory)
      items = items.filter((p) => p.category === urlCategory);
    if (brands.length) items = items.filter((p) => brands.includes(p.brand));
    items = items.filter((p) => p.price <= maxPrice);

    switch (sort) {
      case "price-asc":
        items = [...items].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items = [...items].sort((a, b) => b.price - a.price);
        break;
      default:
        items = [...items].sort((a, b) => b.createdAt - a.createdAt);
    }
    return items;
  }, [search, urlCategory, brands, maxPrice, sort]);

  const clearAll = () => {
    setSearch("");
    setBrands([]);
    setMaxPrice(100000);
    setSort("newest");
    setParams(new URLSearchParams(), { replace: true });
  };

  const toggleBrand = (brand: string) =>
    setBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );

  const hasActiveFilters =
    !!search || !!urlCategory || brands.length > 0 || maxPrice < 100000;

  const filters = (
    <div className="space-y-7">
      {/* Search */}
      <div>
        <label className="label">Search</label>
        <div className="relative">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35"
          />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setUrlParam("q", e.target.value);
            }}
            placeholder="e.g. Latitude, EliteBook…"
            className="input pl-9"
          />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className="label">Category</label>
        <div className="space-y-1.5">
          <button
            onClick={() => setUrlParam("category", null)}
            className={cx(
              "block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition",
              !urlCategory ? "bg-ink text-white" : "bg-paper text-ink/70 hover:text-ink"
            )}
          >
            All Laptops
          </button>
          {allCategories.map((cat) => (
            <button
              key={cat}
              onClick={() =>
                setUrlParam("category", urlCategory === cat ? null : cat)
              }
              className={cx(
                "block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold transition",
                urlCategory === cat
                  ? "bg-ink text-white"
                  : "bg-paper text-ink/70 hover:text-ink"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label className="label">Brand</label>
        <div className="space-y-1.5">
          {allBrands.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-semibold text-ink/70 transition hover:bg-paper"
            >
              <input
                type="checkbox"
                checked={brands.includes(brand)}
                onChange={() => toggleBrand(brand)}
                className="h-4 w-4 rounded border-ink/25 accent-accent"
              />
              {brand}
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="label">
          Max price:{" "}
          <span className="text-accent">
            ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </label>
        <input
          type="range"
          min={15000}
          max={100000}
          step={5000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-accent"
        />
      </div>


      {hasActiveFilters && (
        <button
          onClick={clearAll}
          className="btn-outline w-full py-2.5 text-sm"
        >
          <RotateCcw size={14} /> Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container-x py-8 md:py-12">
      {/* Breadcrumb + heading */}
      <nav className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
        <Link to="/" className="transition hover:text-accent">
          Home
        </Link>
        <span>/</span>
        <span className="text-ink">All Laptops</span>
        {urlCategory && (
          <>
            <span>/</span>
            <span className="text-ink">{urlCategory}</span>
          </>
        )}
      </nav>

      <div className="mt-4 overflow-hidden rounded-3xl bg-gradient-to-r from-ink via-ink-700 to-accent px-6 py-7 text-white md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-neon">Noor Computers · Kurla, Mumbai</p>
            <h1 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              {urlCategory || "All Laptops"}
            </h1>
            <p className="mt-1.5 text-sm text-white/70">
              One clear price · quality tested with warranty · happy customers across Mumbai
              {search && <> · results for “{search}”</>}
            </p>
          </div>
          <span className="badge bg-white/15 text-white">★ 4.9 on Google · 91 reviews</span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <p className="text-sm font-semibold text-ink/55">Use the filters, or simply call / WhatsApp us and we will help you choose.</p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFiltersOpen(true)}
            className="btn-outline px-4 py-2.5 text-sm lg:hidden"
          >
            <Filter size={15} /> Filters
          </button>
          <div className="relative">
            <SlidersHorizontal
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="appearance-none rounded-full border border-ink/10 bg-white py-2.5 pl-9 pr-9 text-base lg:text-sm font-semibold outline-none transition focus:border-accent"
            >
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-36 rounded-2xl border border-ink/8 bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-base font-bold">Filters</h2>
              {hasActiveFilters && (
                <button
                  onClick={clearAll}
                  className="text-xs font-bold text-accent hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
            {filters}
          </div>
        </aside>

        {/* Grid */}
        <div>
          {filtered.length === 0 ? (
            <div className="card grid place-items-center px-6 py-20 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-paper">
                <Search size={26} className="text-ink/30" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">
                No laptops match those filters
              </h3>
              <p className="mt-1 max-w-sm text-sm text-ink/50">
                Try widening your price range or clearing a filter or two.
              </p>
              <button onClick={clearAll} className="btn-primary mt-5 px-6 py-2.5 text-sm">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            onClick={() => setFiltersOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Filters</h2>
              <button
                onClick={() => setFiltersOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-paper"
                aria-label="Close filters"
              >
                <X size={16} />
              </button>
            </div>
            {filters}
            <button
              onClick={() => setFiltersOpen(false)}
              className="btn-primary mt-6 w-full py-3"
            >
              Show {filtered.length} results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Shop;
