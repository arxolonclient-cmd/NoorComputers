import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowUpRight,
  BadgePercent,
  ExternalLink,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  Package,
  Pencil,
  Plus,
  Search,
  Settings as SettingsIcon,
  ShoppingCart,
  Store,
  Trash2,
  TrendingUp,
  Upload,
  X,
} from "lucide-react";
import Logo from "../../components/Logo";
import {
  changeAdminPassword,
  deleteOrder,
  deleteProduct,
  getSettings,
  isAdminUnlocked,
  listOrders,
  listProducts,
  lockAdmin,
  requestAdminResetCode,
  resetAdminPasswordWithCode,
  saveProduct,
  saveSettings,
  unlockAdmin,
  updateOrderStatus,
} from "../../api/store";
import { cx, formatDate, formatDateTime, formatPrice } from "../../lib/format";
import { BRANDS, CATEGORIES } from "../../data/seed";
import type { Order, OrderStatus, Product, Settings } from "../../types";
import { ORDER_STATUSES } from "../../types";

/* =================================================================== */
/* Helpers                                                             */
/* =================================================================== */

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read failed"));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 900;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("no canvas"));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("bad image"));
      img.src = String(reader.result ?? "");
    };
    reader.readAsDataURL(file);
  });
}

const STATUS_BADGE: Record<OrderStatus, string> = {
  Pending: "bg-gold/15 text-gold",
  Confirmed: "bg-accent/12 text-accent",
  Packed: "bg-accent/10 text-accent-dark",
  Shipped: "bg-neon/15 text-teal-600",
  Delivered: "bg-success/12 text-success",
  Cancelled: "bg-deal/12 text-deal",
};

const PAYMENT_LABEL: Record<string, string> = { whatsapp: "WhatsApp enquiry", cod: "Cash on delivery (₹890 advance)", full: "Full payment" };

/* Main Admin sections, in header order. Low Stock is always last.
   The old Sell / Repair enquiry sections are removed from the panel;
   any stored enquiry data is left untouched in storage. */
const TABS = [
  { id: "overview", label: "Overview", short: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", short: "Orders", icon: ShoppingCart },
  { id: "inventory", label: "Inventory", short: "Inventory", icon: Package },
  { id: "add", label: "Add New Laptop", short: "Add", icon: Plus },
  { id: "settings", label: "Settings", short: "Settings", icon: SettingsIcon },
  { id: "offers", label: "Offers", short: "Offers", icon: BadgePercent },
  { id: "lowstock", label: "Low Stock", short: "Low Stock", icon: AlertTriangle },
] as const;

export function lowStockThreshold(): number {
  const value = getSettings().lowStockThreshold ?? 4;
  return Math.min(50, Math.max(0, Math.round(value) || 0));
}

type TabId = (typeof TABS)[number]["id"];

function getStatusBadge(status: string): string {
  if (status in STATUS_BADGE) {
    return STATUS_BADGE[status as OrderStatus];
  }
  return "bg-paper text-ink/70";
}

/* =================================================================== */
/* Login gate                                                          */
/* =================================================================== */

function AdminGateScreen({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [forgot, setForgot] = useState(false);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [sentCode, setSentCode] = useState("");
  const [newPw, setNewPw] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (unlockAdmin(password)) onSuccess();
    else setError("Incorrect management password.");
  };

  return (
    <div className="nc-admin grid min-h-screen w-full overflow-x-hidden place-items-center bg-ink px-4 py-6">
      <form
        onSubmit={submit}
        className="w-full max-w-md min-w-0 overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <div className="relative bg-gradient-to-br from-ink to-ink-700 px-5 sm:px-7 pb-8 pt-7 text-white">
          <Logo inverted />
          <h1 className="mt-6 font-display text-2xl font-bold">Management Login</h1>
          <p className="mt-1.5 text-sm text-white/55">
            Enter the admin password to manage stock and orders.
          </p>
          <span className="absolute right-5 sm:right-6 top-6 grid h-12 w-12 place-items-center rounded-2xl bg-[#FDA739]">
            <Lock size={22} className="text-ink" />
          </span>
        </div>
        <div className="px-5 sm:px-7 py-7">
          <label className="label" htmlFor="gate-pw">
            Admin Password
          </label>
          <input
            id="gate-pw"
            type="password"
            autoFocus
            className="input w-full min-w-0"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="••••••••"
          />
          {error && <p className="field-error">{error}</p>}
          <button type="submit" className="btn-primary mt-4 w-full py-3.5">
            <Lock size={16} /> Unlock Dashboard
          </button>
          <button type="button" onClick={() => setForgot((v) => !v)}
            className="mt-3 block w-full text-center text-sm font-bold text-accent hover:underline">
            Forgot Password?
          </button>
          {forgot && (
            <div className="mt-4 space-y-3 rounded-2xl border border-ink/10 bg-paper p-4">
              <p className="text-xs leading-relaxed text-ink/60">
                Apna contact number likhein. Code Noor Computers ke WhatsApp number
                (+91 84548 04048) par mangwaya jayega — code milne par yahan likh kar
                naya password set kar dein.
              </p>
              <input className="input w-full min-w-0" inputMode="tel" placeholder="Contact number"
                value={phone} onChange={(e) => setPhone(e.target.value)} />
              <button type="button" className="btn-dark w-full py-2.5 text-sm"
                onClick={() => {
                  const c = requestAdminResetCode(phone);
                  if (!c) { setMsg("Sahi contact number likhein."); return; }
                  setSentCode(c);
                  window.open(`https://wa.me/918454804048?text=${encodeURIComponent(`Assalamualaikum, Noor Computers management password reset code chahiye. Mera number: ${phone}. Code: ${c}`)}`, "_blank");
                  setMsg("WhatsApp khul gaya hai — message bhej dein, phir code yahan likhein.");
                }}>
                WhatsApp par code mangwayein
              </button>
              {sentCode && (
                <>
                  <input className="input w-full min-w-0" inputMode="numeric" placeholder="6-digit code"
                    value={code} onChange={(e) => setCode(e.target.value)} />
                  <input className="input w-full min-w-0" type="password" placeholder="Naya password"
                    value={newPw} onChange={(e) => setNewPw(e.target.value)} />
                  <button type="button" className="btn-primary w-full py-2.5 text-sm"
                    onClick={() => {
                      const err = resetAdminPasswordWithCode(code, newPw);
                      setMsg(err ?? "Password reset ho gaya. Ab naye password se login karein.");
                      if (!err) { setForgot(false); setSentCode(""); }
                    }}>
                    Password Reset Karein
                  </button>
                </>
              )}
              {msg && <p className="text-xs font-bold text-ink/70">{msg}</p>}
            </div>
          )}
          <Link
            to="/"
            className="mt-4 block text-center text-xs font-bold text-accent hover:underline"
          >
            ← Back to store
          </Link>
        </div>
      </form>
    </div>
  );
}

/* =================================================================== */
/* Product form modal                                                  */
/* =================================================================== */

interface ProductSpecs {
  cpu: string;
  ram: string;
  storage: string;
  display: string;
  gpu: string;
  os: string;
  battery: string;
  weight: string;
  keyboard: string;
  ports: string;
  warranty: string;
}

interface ProductDraft {
  name: string;
  brand: string;
  category: string;
  price: number;
  discount: number;
  compareAtPrice: number;
  showCompare: "yes" | "no";
  stock: number;
  image: string;
  description: string;
  specs: ProductSpecs;
  featured: boolean;
  deal: boolean;
}

const EMPTY_SPECS: ProductSpecs = {
  cpu: "",
  ram: "",
  storage: "",
  display: "",
  gpu: "",
  os: "Windows 11 Home",
  battery: "",
  weight: "",
  keyboard: "",
  ports: "",
  warranty: "Warranty available — confirm duration with the shop",
};

const EMPTY_PRODUCT: ProductDraft = {
  name: "",
  brand: "HP",
  category: CATEGORIES[0] ?? "Laptops",
  price: 0,
  discount: 0,
  compareAtPrice: 0,
  showCompare: "yes",
  stock: 1,
  image: "",
  description: "",
  specs: { ...EMPTY_SPECS },
  featured: false,
  deal: false,
};

const SPEC_FIELDS: readonly (readonly [keyof ProductSpecs, string])[] = [
  ["cpu", "Processor"],
  ["ram", "RAM"],
  ["storage", "Storage"],
  ["display", "Display"],
  ["gpu", "Graphics"],
  ["os", "Operating System"],
  ["battery", "Battery"],
  ["weight", "Weight"],
  ["keyboard", "Keyboard"],
  ["ports", "Ports"],
  ["warranty", "Warranty"],
];

function ProductModal({
  initial,
  onClose,
  onSaved,
}: {
  initial?: Product;
  onClose: () => void;
  onSaved: (name: string) => void;
}) {
  const [draft, setDraft] = useState<ProductDraft>(() =>
    initial
      ? {
          name: initial.name,
          brand: initial.brand,
          category: initial.category,
          price: initial.price,
          discount: initial.discount,
          compareAtPrice: initial.compareAtPrice ?? 0,
          showCompare: initial.showCompare ?? "yes",
          stock: initial.stock,
          image: initial.image,
          description: initial.description,
          specs: { ...EMPTY_SPECS, ...(initial.specs as Partial<ProductSpecs>) },
          featured: Boolean(initial.featured),
          deal: Boolean(initial.deal),
        }
      : { ...EMPTY_PRODUCT, specs: { ...EMPTY_SPECS } }
  );
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const setField = <K extends keyof ProductDraft>(key: K, value: ProductDraft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const setSpec = (key: keyof ProductSpecs, value: string) =>
    setDraft((d) => ({ ...d, specs: { ...d.specs, [key]: value } }));

  const handleFile = async (file?: File | null) => {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      setError("Image must be under 8 MB.");
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      setField("image", dataUrl);
      setError("");
    } catch {
      setError("Could not read that image file.");
    } finally {
      setUploading(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (draft.name.trim().length < 3) {
      setError("Enter a product name (min 3 chars).");
      return;
    }
    if (!draft.brand.trim()) {
      setError("Enter a brand.");
      return;
    }
    if (draft.price <= 0) {
      setError("Enter a valid price.");
      return;
    }
    if (draft.stock < 0) {
      setError("Stock cannot be negative.");
      return;
    }
    if (!draft.image.trim()) {
      setError("Please upload a picture of the laptop.");
      return;
    }
    if (draft.showCompare === "no" && draft.compareAtPrice <= draft.price) {
      setError(
        "Cross price is ON (No): the old price must be higher than the new price."
      );
      return;
    }

    const cleanedSpecs: ProductSpecs = {
      cpu: draft.specs.cpu.trim(),
      ram: draft.specs.ram.trim(),
      storage: draft.specs.storage.trim(),
      display: draft.specs.display.trim(),
      gpu: draft.specs.gpu.trim(),
      os: draft.specs.os.trim(),
      battery: draft.specs.battery.trim(),
      weight: draft.specs.weight.trim(),
      keyboard: draft.specs.keyboard.trim(),
      ports: draft.specs.ports.trim(),
      warranty: draft.specs.warranty.trim(),
    };

    const storeName = getSettings().storeName;

    const productInput = {
      name: draft.name.trim(),
      brand: draft.brand.trim(),
      category: draft.category,
      price: Number(draft.price),
      discount: Math.min(90, Math.max(0, Number(draft.discount))),
      compareAtPrice: Number(draft.compareAtPrice) || undefined,
      showCompare: draft.showCompare,
      images: initial?.images,
      stock: Number(draft.stock),
      image: draft.image.trim(),
      description:
        draft.description.trim() ||
        `${draft.name.trim()} — premium refurbished, quality-tested at ${storeName}, Kurla, Mumbai.`,
      specs: cleanedSpecs,
      featured: draft.featured,
      deal: draft.deal,
      rating: initial?.rating ?? 4.7,
      reviews: initial?.reviews ?? 0,
    };

    if (initial) {
      saveProduct({ ...productInput, id: initial.id });
    } else {
      saveProduct({ ...productInput, id: "" });
    }
    onSaved(draft.name.trim());
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden bg-ink/70 p-3 sm:p-4 backdrop-blur-sm">
      <div className="mx-auto mt-3 sm:mt-8 w-full max-w-3xl min-w-0 rounded-3xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-3xl border-b border-ink/8 bg-white px-4 sm:px-6 py-4">
          <h3 className="font-display text-lg font-bold">
            {initial ? "Edit Product" : "Add New Laptop"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-paper transition hover:bg-ink hover:text-white"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-5 px-4 sm:px-6 py-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2 min-w-0">
              <label className="label">Product Name *</label>
              <input
                className="input w-full min-w-0"
                value={draft.name}
                onChange={(e) => setField("name", e.target.value)}
                placeholder="HP Pavilion 15 Core i5 13th Gen"
              />
            </div>
            <div className="min-w-0">
              <label className="label">Brand *</label>
              <input
                className="input w-full min-w-0"
                list="brand-list"
                value={draft.brand}
                onChange={(e) => setField("brand", e.target.value)}
                placeholder="HP"
              />
              <datalist id="brand-list">
                {BRANDS.map((b) => (
                  <option key={b} value={b} />
                ))}
              </datalist>
            </div>
            <div className="min-w-0">
              <label className="label">Category *</label>
              <select
                className="input w-full min-w-0"
                value={draft.category}
                onChange={(e) => setField("category", e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label className="label">New Price (₹) *</label>
              <input
                type="number"
                min={0}
                className="input w-full min-w-0"
                value={draft.price || ""}
                onChange={(e) => setField("price", Number(e.target.value))}
                placeholder="31500"
              />
            </div>
            <div className="min-w-0">
              <label className="label">Old Price (₹) — cross karne ke liye</label>
              <input
                type="number" min={0} className="input w-full min-w-0"
                value={draft.compareAtPrice || ""}
                onChange={(e) => setField("compareAtPrice", Number(e.target.value))}
                placeholder="e.g. 36000"
              />
              <p className="mt-1 text-xs text-ink/45">Manager yahan purani/high price likhe. Neeche No select ho to ye price cross karke new price dikhegi.</p>
            </div>
            <div className="min-w-0 sm:col-span-2">
              <label className="label">Cross Price? Yes / No</label>
              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Cross price yes or no">
                <button
                  type="button"
                  role="radio"
                  aria-checked={draft.showCompare === "yes"}
                  onClick={() => setField("showCompare", "yes")}
                  className={cx(
                    "min-h-[52px] rounded-xl border-2 px-3 py-2 text-left text-sm font-bold transition",
                    draft.showCompare === "yes"
                      ? "border-[#FB9D22] bg-[#FFF4E0] text-ink"
                      : "border-ink/12 bg-white text-ink/60 hover:border-ink/30"
                  )}
                >
                  Yes
                  <span className="block text-xs font-semibold text-ink/55">
                    Sirf direct new price dikhao
                  </span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={draft.showCompare === "no"}
                  onClick={() => setField("showCompare", "no")}
                  className={cx(
                    "min-h-[52px] rounded-xl border-2 px-3 py-2 text-left text-sm font-bold transition",
                    draft.showCompare === "no"
                      ? "border-[#FB9D22] bg-[#FFF4E0] text-ink"
                      : "border-ink/12 bg-white text-ink/60 hover:border-ink/30"
                  )}
                >
                  No
                  <span className="block text-xs font-semibold text-ink/55">
                    Old price cross + new price dikhao
                  </span>
                </button>
              </div>
              <p className="mt-1.5 text-xs text-ink/45">
                {draft.showCompare === "yes"
                  ? "Website par sirf new price nazar aayegi."
                  : "Website par old price cross (line ke saath) aur neeche new price nazar aayegi. Old price, new price se zyada honi chahiye."}
              </p>
            </div>
            <div className="min-w-0">
              <label className="label">Discount % (manager likh sakta hai)</label>
              <input type="number" min={0} max={90} className="input w-full min-w-0"
                value={draft.discount || ""}
                onChange={(e) => setField("discount", Number(e.target.value))}
                placeholder="0" />
            </div>
            <div className="min-w-0">
              <label className="label">Stock Units *</label>
              <input
                type="number"
                min={0}
                className="input w-full min-w-0"
                value={draft.stock}
                onChange={(e) => setField("stock", Number(e.target.value))}
              />
            </div>
            <div className="flex flex-wrap items-end gap-4 pb-1">
              <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-ink/70">
                <input
                  type="checkbox"
                  checked={draft.featured}
                  onChange={(e) => setField("featured", e.target.checked)}
                  className="h-4 w-4 accent-accent"
                />
                Featured
              </label>
            </div>
          </div>

          <div>
            <label className="label">Laptop Picture *</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="grid h-32 w-full shrink-0 place-items-center overflow-hidden rounded-xl border border-ink/10 bg-paper sm:w-40">
                {draft.image ? (
                  <img src={draft.image} alt="" className="h-full w-full object-cover" />
                ) : (
                  <ImageIcon size={24} className="text-ink/25" />
                )}
              </div>
              <div className="min-w-0 flex-1 space-y-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => void handleFile(e.target.files?.[0])}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="btn-primary min-h-[52px] w-full justify-center px-5 py-3 text-[15px] sm:w-auto"
                  disabled={uploading}
                >
                  <Upload size={18} />
                  {uploading
                    ? "Picture tayyar ho rahi hai…"
                    : draft.image
                      ? "Change Picture — nayi picture upload karein"
                      : "Upload Picture — apni picture lagayein"}
                </button>
                {draft.image.startsWith("data:") && (
                  <p className="text-xs font-bold text-success">
                    ✓ Picture upload ho gayi hai — upar preview dekh lein. Save karne par website par dikhegi.
                  </p>
                )}
                <input
                  className="input w-full min-w-0"
                  value={draft.image.startsWith("data:") ? "" : draft.image}
                  onChange={(e) => setField("image", e.target.value)}
                  placeholder="Picture link (optional — sirf agar link ho)"
                  aria-label="Picture link, optional"
                />
                <p className="text-[11px] text-ink/45">
                  Picture phone/computer se upload karein — link likhna lazmi nahi.
                  Picture khud chhoti/compress hokar save hoti hai taake storage full na ho.
                </p>
              </div>
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea
              rows={3}
              className="input w-full min-w-0 resize-none"
              value={draft.description}
              onChange={(e) => setField("description", e.target.value)}
              placeholder="Short marketing description shown on the product page…"
            />
          </div>

          <div>
            <label className="label">Specifications</label>
            <div className="grid gap-3 sm:grid-cols-2">
              {SPEC_FIELDS.map(([key, label]) => (
                <div key={key} className="min-w-0">
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-ink/45">
                    {label}
                  </label>
                  <input
                    className="input w-full min-w-0 !py-2.5"
                    value={draft.specs[key]}
                    onChange={(e) => setSpec(key, e.target.value)}
                    placeholder={label}
                  />
                </div>
              ))}
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-deal/10 px-4 py-3 text-sm font-semibold text-deal">
              {error}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-3 border-t border-ink/8 pt-5">
            <button type="button" onClick={onClose} className="btn-outline flex-1 py-3">
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1 py-3">
              {initial ? "Save Changes" : "Add to Store"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =================================================================== */
/* Overview tab                                                        */
/* =================================================================== */

function OverviewTab({ onTab }: { onTab: (t: TabId) => void }) {
  const orders = listOrders();
  const products = listProducts();
  const pending = orders.filter((o) => o.status === "Pending");
  const revenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.total, 0);
  const threshold = lowStockThreshold();
  const lowStock = products
    .filter((p) => p.stock <= threshold)
    .sort((a, b) => a.stock - b.stock);
  const dealCount = products.length;

  const stats = [
    { label: "Total Orders", value: orders.length, icon: ShoppingCart, tone: "bg-accent/10 text-accent" },
    { label: "Pending Orders", value: pending.length, icon: Package, tone: "bg-gold/15 text-gold" },
    { label: "Revenue (₹)", value: formatPrice(revenue), icon: TrendingUp, tone: "bg-success/10 text-success" },
    { label: "Laptops in Shop", value: dealCount, icon: BadgePercent, tone: "bg-deal/10 text-deal" },
  ];

  return (
    <div className="space-y-6 min-w-0">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="min-w-0 rounded-2xl border border-ink/8 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className={cx("grid h-10 w-10 place-items-center rounded-xl", tone)}>
                <Icon size={19} />
              </span>
              <ArrowUpRight size={15} className="text-ink/25" />
            </div>
            <p className="mt-3 truncate font-display text-2xl font-bold">{value}</p>
            <p className="text-xs font-bold uppercase tracking-wider text-ink/45">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "New Orders", value: pending.length, tab: "orders" as TabId, icon: ShoppingCart, tone: "bg-[#FFF4E0] text-[#B95E00]" },
          { label: "Inventory — saaray laptops", value: products.length, tab: "inventory" as TabId, icon: Package, tone: "bg-ink/5 text-ink" },
          { label: `Low Stock — ${threshold} ya kam`, value: lowStock.length, tab: "lowstock" as TabId, icon: AlertTriangle, tone: "bg-[#FFF4E0] text-[#B95E00]" },
        ].map(({ label, value, tab, icon: Icon, tone }) => (
          <button
            key={label}
            type="button"
            onClick={() => onTab(tab)}
            className="min-w-0 rounded-2xl border border-ink/8 bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg"
          >
            <span className={cx("grid h-10 w-10 place-items-center rounded-xl", tone)}>
              <Icon size={19} />
            </span>
            <p className="mt-3 font-display text-2xl font-bold">{value}</p>
            <p className="text-xs font-bold uppercase tracking-wider text-ink/45">{label} →</p>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="min-w-0 rounded-2xl border border-ink/8 bg-white">
          <div className="flex items-center justify-between border-b border-ink/8 px-4 sm:px-5 py-4">
            <h3 className="font-display font-bold">Recent Orders</h3>
            <button
              type="button"
              onClick={() => onTab("orders")}
              className="shrink-0 text-xs font-bold text-accent hover:underline"
            >
              View all →
            </button>
          </div>
          {orders.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-ink/45">
              No orders yet — they&apos;ll appear here as customers check out.
            </p>
          ) : (
            <ul className="divide-y divide-ink/6">
              {orders.slice(0, 6).map((o) => (
                <li key={o.id} className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 px-4 sm:px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{o.customer.name}</p>
                    <p className="truncate text-xs text-ink/50">
                      {o.id} · {formatDate(o.createdAt)} · {o.items.length} item(s)
                    </p>
                  </div>
                  <span className={cx("badge shrink-0", getStatusBadge(o.status))}>{o.status}</span>
                  <span className="shrink-0 sm:w-24 text-right text-sm font-bold">
                    {formatPrice(o.total)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="min-w-0 rounded-2xl border border-ink/8 bg-white">
          <div className="flex items-center justify-between border-b border-ink/8 px-4 sm:px-5 py-4">
            <h3 className="font-display font-bold">Low Stock — {threshold} ya kam bache hain</h3>
            <button
              type="button"
              onClick={() => onTab("lowstock")}
              className="shrink-0 text-xs font-bold text-accent hover:underline"
            >
              Manage →
            </button>
          </div>
          {lowStock.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-ink/45">
              All products are well stocked. 🎉
            </p>
          ) : (
            <ul className="divide-y divide-ink/6">
              {lowStock.slice(0, 6).map((p) => (
                <li key={p.id} className="flex items-center gap-3 px-4 sm:px-5 py-3.5">
                  <img src={p.image} alt="" className="h-10 w-10 shrink-0 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="text-clamp-2 text-sm font-bold leading-tight">{p.name}</p>
                    <p className="text-xs text-ink/50">{formatPrice(p.price)}</p>
                  </div>
                  <span
                    className={cx(
                      "badge shrink-0",
                      p.stock === 0 ? "bg-deal/12 text-deal" : "bg-gold/15 text-gold"
                    )}
                  >
                    {p.stock === 0 ? "Out" : `${p.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* =================================================================== */
/* Inventory tab — every laptop, fully editable, mobile cards          */
/* =================================================================== */

function stockBadge(stock: number, threshold: number) {
  if (stock === 0) return "bg-red-50 text-red-700";
  if (stock <= threshold) return "bg-[#FFF4E0] text-[#B95E00]";
  return "bg-success/12 text-success";
}

function InventoryTab({
  bump,
  onAdd,
  onEdit,
}: {
  bump: () => void;
  onAdd: () => void;
  onEdit: (p: Product) => void;
}) {
  const [search, setSearch] = useState("");
  const products = listProducts();
  const threshold = lowStockThreshold();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (p: Product) => {
    if (window.confirm(`Delete "${p.name}" from the store? This cannot be undone.`)) {
      deleteProduct(p.id);
      bump();
    }
  };

  return (
    <div className="space-y-4 min-w-0">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-ink/8 bg-white p-4">
        <div className="relative w-full sm:w-auto sm:min-w-52 flex-1 min-w-0">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Laptop search karein…"
            aria-label="Search laptops"
            className="input w-full min-w-0 !py-3 pl-9"
          />
        </div>
        <span className="text-xs font-bold text-ink/45">
          {products.length} laptops inventory mein
        </span>
        <button
          type="button"
          onClick={onAdd}
          className="btn-primary min-h-[48px] w-full justify-center px-5 py-3 text-sm sm:w-auto"
        >
          <Plus size={16} /> Add New Laptop
        </button>
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-ink/8 bg-white px-6 py-14 text-center">
          <Package size={30} className="mx-auto text-ink/25" />
          <p className="mt-3 font-display font-bold">Koi laptop nahi mila</p>
          <p className="mt-1 text-sm text-ink/50">
            Search change karke dekhein, ya naya laptop add karein.
          </p>
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((p) => (
          <article
            key={p.id}
            className="min-w-0 rounded-2xl border border-ink/8 bg-white p-4"
          >
            <div className="flex items-start gap-3">
              <img
                src={p.image}
                alt=""
                className="h-16 w-20 shrink-0 rounded-xl border border-ink/8 bg-[#EEF2F7] object-contain p-1"
              />
              <div className="min-w-0 flex-1">
                <p className="text-clamp-2 text-sm font-bold leading-snug">{p.name}</p>
                <p className="mt-0.5 text-xs text-ink/50">
                  {p.brand} · {p.category}
                  {p.featured ? " · Featured" : ""}
                </p>
                <p className="mt-1.5 text-[15px] font-extrabold text-ink">
                  {p.showCompare === "no" &&
                  typeof p.compareAtPrice === "number" &&
                  p.compareAtPrice > p.price ? (
                    <>
                      <span className="mr-1.5 text-[13px] font-semibold text-ink/45 line-through">
                        {formatPrice(p.compareAtPrice)}
                      </span>
                      {formatPrice(p.price)}
                    </>
                  ) : (
                    formatPrice(p.price)
                  )}
                </p>
              </div>
              <span className={cx("badge shrink-0", stockBadge(p.stock, threshold))}>
                Stock {p.stock}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
              <button
                type="button"
                onClick={() => onEdit(p)}
                className="btn-primary min-h-[48px] justify-center px-4 py-3 text-sm"
              >
                <Pencil size={15} /> Edit — price, picture, stock
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p)}
                className="grid min-h-[48px] w-12 place-items-center rounded-full border border-ink/12 text-ink/55 transition hover:border-red-300 hover:text-red-600"
                aria-label={`Delete ${p.name}`}
                title="Delete laptop"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* =================================================================== */
/* Add New Laptop tab                                                  */
/* =================================================================== */

function AddTab({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-ink/8 bg-white px-5 py-10 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#FFF4E0] text-[#B95E00]">
        <Plus size={30} />
      </span>
      <h2 className="mt-4 font-display text-xl font-bold">Add New Laptop</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/60">
        Naya laptop shop mein lagayein — name, brand, price, stock, details
        aur apni picture upload karke. Save karte hi website par nazar aayega.
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="btn-primary mt-6 min-h-[52px] w-full justify-center px-6 py-3.5 text-[15px]"
      >
        <Plus size={18} /> Naya Laptop Add Karein
      </button>
    </div>
  );
}

/* =================================================================== */
/* Low Stock tab (last) — kam stock walay laptops, stock yahin update  */
/* =================================================================== */

function LowStockTab({
  bump,
  onEdit,
}: {
  bump: () => void;
  onEdit: (p: Product) => void;
}) {
  const threshold = lowStockThreshold();
  const products = listProducts()
    .filter((p) => p.stock <= threshold)
    .sort((a, b) => a.stock - b.stock || a.name.localeCompare(b.name));
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [savedId, setSavedId] = useState("");

  const saveStock = (p: Product) => {
    const next = Math.max(0, Math.round(Number(drafts[p.id] ?? p.stock) || 0));
    saveProduct({ ...p, stock: next });
    setSavedId(p.id);
    bump();
  };

  return (
    <div className="space-y-4 min-w-0">
      <div className="rounded-2xl border border-[#FB9D22]/40 bg-[#FFF4E0] p-4 sm:p-5">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <AlertTriangle size={20} className="text-[#B95E00]" /> Low Stock
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-ink/70">
          Jin laptops ka stock <strong>{threshold} ya us se kam</strong> hai, wo
          yahan hain ({products.length}). Naya stock likh kar Save dabayein —
          website par foran update ho jayega. Ye limit Settings mein change
          ho sakti hai.
        </p>
      </div>

      {products.length === 0 && (
        <div className="rounded-2xl border border-ink/8 bg-white px-6 py-14 text-center">
          <Package size={30} className="mx-auto text-ink/25" />
          <p className="mt-3 font-display font-bold">Sab laptops ka stock theek hai</p>
          <p className="mt-1 text-sm text-ink/50">
            Kisi laptop ka stock {threshold} ya kam nahi hai.
          </p>
        </div>
      )}

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {products.map((p) => (
          <article key={p.id} className="min-w-0 rounded-2xl border border-ink/8 bg-white p-4">
            <div className="flex items-start gap-3">
              <img
                src={p.image}
                alt=""
                className="h-16 w-20 shrink-0 rounded-xl border border-ink/8 bg-[#EEF2F7] object-contain p-1"
              />
              <div className="min-w-0 flex-1">
                <p className="text-clamp-2 text-sm font-bold leading-snug">{p.name}</p>
                <p className="mt-0.5 text-xs text-ink/50">
                  {p.brand} · {formatPrice(p.price)}
                </p>
                <span className={cx("badge mt-2", stockBadge(p.stock, threshold))}>
                  {p.stock === 0 ? "Stock khatam — 0" : `Sirf ${p.stock} bache hain`}
                </span>
              </div>
            </div>
            <div className="mt-3 flex items-end gap-2">
              <label className="min-w-0 flex-1">
                <span className="label">Naya stock</span>
                <input
                  type="number"
                  min={0}
                  inputMode="numeric"
                  className="input w-full min-w-0 !py-3"
                  value={drafts[p.id] ?? String(p.stock)}
                  onChange={(e) =>
                    setDrafts((d) => ({ ...d, [p.id]: e.target.value }))
                  }
                  aria-label={`New stock for ${p.name}`}
                />
              </label>
              <button
                type="button"
                onClick={() => saveStock(p)}
                className="btn-primary min-h-[48px] shrink-0 justify-center px-5 py-3 text-sm"
              >
                Save
              </button>
            </div>
            {savedId === p.id && (
              <p className="mt-2 text-xs font-bold text-success">
                ✓ Stock save ho gaya.
              </p>
            )}
            <button
              type="button"
              onClick={() => onEdit(p)}
              className="btn-outline mt-3 min-h-[44px] w-full justify-center px-4 py-2.5 text-sm"
            >
              <Pencil size={14} /> Poora laptop edit karein
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

/* =================================================================== */
/* Orders tab                                                          */
/* =================================================================== */

function OrdersTab({ bump }: { bump: () => void }) {
  const [filter, setFilter] = useState<OrderStatus | "All">("All");
  const [query, setQuery] = useState("");

  const orders = listOrders();
  const filtered = orders.filter(
    (o) =>
      (filter === "All" || o.status === filter) &&
      (query === "" ||
        o.id.toLowerCase().includes(query.toLowerCase()) ||
        o.customer.name.toLowerCase().includes(query.toLowerCase()) ||
        o.customer.phone.includes(query) ||
        o.customer.email.toLowerCase().includes(query.toLowerCase()))
  );

  const changeStatus = (order: Order, status: OrderStatus) => {
    updateOrderStatus(order.id, status);
    bump();
  };

  return (
    <div className="space-y-4 min-w-0">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-ink/8 bg-white p-4">
        <div className="relative w-full sm:w-auto sm:min-w-52 flex-1 min-w-0">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by ID, name, phone, email…"
            className="input w-full min-w-0 !py-2.5 pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["All", ...ORDER_STATUSES] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={cx(
                "min-h-[44px] rounded-full px-4 py-2.5 text-[13px] font-bold transition",
                filter === s ? "bg-[#FDA739] text-ink" : "bg-paper text-ink/60 hover:text-ink"
              )}
            >
              {s}
              <span className="ml-1 opacity-60">
                {s === "All"
                  ? orders.length
                  : orders.filter((o) => o.status === s).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-ink/8 bg-white px-6 py-14 text-center">
          <ShoppingCart size={30} className="mx-auto text-ink/25" />
          <p className="mt-3 font-display font-bold">No orders found</p>
          <p className="mt-1 text-sm text-ink/50">
            New customer orders will appear here instantly.
          </p>
        </div>
      )}

      {filtered.map((order) => (
        <div key={order.id} className="min-w-0 rounded-2xl border border-ink/8 bg-white">
          <div className="flex flex-wrap items-center gap-3 border-b border-ink/8 px-4 sm:px-5 py-4">
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold break-words">
                {order.id}
                <span className={cx("badge ml-2 align-middle", getStatusBadge(order.status))}>
                  {order.status}
                </span>
              </p>
              <p className="text-xs text-ink/50">
                {formatDateTime(order.createdAt)} · {order.items.length} item(s) ·{" "}
                {PAYMENT_LABEL[order.paymentMethod] ?? order.paymentMethod}
              </p>
            </div>

            <p className="font-display text-lg font-bold">{formatPrice(order.total)}</p>

            <select
              value={order.status}
              onChange={(e) => changeStatus(order, e.target.value as OrderStatus)}
              className="rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-base lg:text-sm font-bold outline-none transition focus:border-accent"
            >
              {ORDER_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                if (window.confirm(`Delete order ${order.id}?`)) {
                  deleteOrder(order.id);
                  bump();
                }
              }}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-ink/10 text-ink/50 transition hover:border-deal hover:text-deal"
              aria-label="Delete order"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="grid gap-5 px-4 sm:px-5 py-4 lg:grid-cols-[1.3fr_1fr]">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-ink/45">Items</p>
              <ul className="mt-2 space-y-2.5">
                {order.items.map((item) => (
                  <li key={item.productId} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt=""
                      className="h-11 w-11 shrink-0 rounded-lg border border-ink/8 object-cover"
                    />
                    <p className="text-clamp-2 min-w-0 flex-1 text-sm font-semibold">
                      {item.name}
                    </p>
                    <span className="shrink-0 text-xs text-ink/50">×{item.qty}</span>
                    <span className="shrink-0 sm:w-24 text-right text-sm font-bold">
                      {formatPrice(item.salePrice * item.qty)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 space-y-1 border-t border-ink/8 pt-3 text-xs text-ink/60">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold">{formatPrice(order.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span className="font-bold">
                    {order.deliveryFee === 0 ? "FREE" : formatPrice(order.deliveryFee)}
                  </span>
                </div>
              </div>
            </div>

            <div className="min-w-0 break-words rounded-xl bg-paper p-4 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-ink/45">
                Customer
              </p>
              <p className="mt-2 font-bold">{order.customer.name}</p>
              <p className="text-ink/65">{order.customer.phone}</p>
              <p className="text-ink/65 break-all">{order.customer.email}</p>
              <p className="mt-2 leading-relaxed text-ink/60">
                {order.customer.address}, {order.customer.city}
              </p>
              {order.notes && (
                <p className="mt-2 rounded-lg bg-gold/10 p-2.5 text-xs font-semibold text-gold-dark">
                  📝 {order.notes}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =================================================================== */
/* Settings tab                                                        */
/* =================================================================== */

function SettingsTab({ bump }: { bump: () => void }) {
  const [form, setForm] = useState<Settings>(() => getSettings());
  const [saved, setSaved] = useState(false);
  const [pw, setPw] = useState({ old: "", next: "", confirm: "" });
  const [pwMsg, setPwMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const setField = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    // Phone / WhatsApp number kabhi yahan se change nahi hota.
    const current = getSettings();
    saveSettings({
      ...form,
      phone: current.phone,
      whatsapp: current.whatsapp,
      adminPassword: current.adminPassword,
      budgetMax: Math.min(
        300000,
        Math.max(20000, Math.round(Number(form.budgetMax) || 90000))
      ),
      lowStockThreshold: Math.min(
        50,
        Math.max(0, Math.round(Number(form.lowStockThreshold) || 0))
      ),
      tickerText: (form.tickerText ?? "").trim(),
      ram16UpgradePrice: Math.max(0, Math.round(Number(form.ram16UpgradePrice) || 4000)),
      storage256UpgradePrice: Math.max(0, Math.round(Number(form.storage256UpgradePrice) || 2500)),
      storage512UpgradePrice: Math.max(0, Math.round(Number(form.storage512UpgradePrice) || 3500)),
      codBookingFee: Math.max(0, Math.round(Number(form.codBookingFee) || 890)),
    });
    setForm(getSettings());
    setSaved(true);
    bump();
  };

  const changePw = (e: FormEvent) => {
    e.preventDefault();
    if (pw.next !== pw.confirm) {
      setPwMsg({ type: "err", text: "New passwords do not match." });
      return;
    }
    const err = changeAdminPassword(pw.old, pw.next);
    if (err) setPwMsg({ type: "err", text: err });
    else {
      setPwMsg({ type: "ok", text: "Management password updated." });
      setPw({ old: "", next: "", confirm: "" });
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] min-w-0">
      <form onSubmit={save} className="min-w-0 rounded-2xl border border-ink/8 bg-white p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold">Website Settings</h3>
          {saved && (
            <span className="badge shrink-0 bg-success/10 text-success">✓ Saved</span>
          )}
        </div>
        <p className="mt-1 text-xs text-ink/50">
          Ye settings save karte hi main website par lag jati hain — upar wali
          blue line, budget range aur shop ki maloomat.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <label className="label">Store Name</label>
            <input
              className="input w-full min-w-0"
              value={form.storeName}
              onChange={(e) => setField("storeName", e.target.value)}
            />
          </div>
          <div className="min-w-0">
            <label className="label">Tagline</label>
            <input
              className="input w-full min-w-0"
              value={form.tagline}
              onChange={(e) => setField("tagline", e.target.value)}
            />
          </div>
          <div className="min-w-0">
            <label className="label">Phone (change nahi hota)</label>
            <input
              className="input w-full min-w-0 bg-paper text-ink/60"
              value={form.phone}
              readOnly
              aria-readonly="true"
            />
          </div>
          <div className="min-w-0">
            <label className="label">WhatsApp (change nahi hota)</label>
            <input
              className="input w-full min-w-0 bg-paper text-ink/60"
              value={form.whatsapp}
              readOnly
              aria-readonly="true"
            />
          </div>
          <div className="min-w-0">
            <label className="label">Email</label>
            <input
              className="input w-full min-w-0"
              value={form.email}
              onChange={(e) => setField("email", e.target.value)}
            />
          </div>
          <div className="min-w-0">
            <label className="label">Opening Hours</label>
            <input
              className="input w-full min-w-0"
              value={form.hours}
              onChange={(e) => setField("hours", e.target.value)}
            />
          </div>
          <div className="sm:col-span-2 min-w-0">
            <label className="label">Upar wali blue line ka text</label>
            <textarea
              rows={2}
              className="input w-full min-w-0 resize-none"
              value={form.tickerText ?? ""}
              onChange={(e) => setField("tickerText", e.target.value)}
              placeholder="Quality-checked laptops in Kurla, Mumbai"
            />
            <p className="mt-1 text-xs text-ink/45">
              Ye text website ke sab se upar blue patti mein dikhta hai (barf/snow
              bhi sirf usi patti mein girti hai). Ek se zyada messages ke liye
              darmiyan mein | lagayein, wo bari bari badlenge.
            </p>
          </div>
          <div className="min-w-0">
            <label className="label">Budget Range — maximum (₹)</label>
            <input
              type="number"
              min={20000}
              max={300000}
              step={1000}
              className="input w-full min-w-0"
              value={form.budgetMax ?? 90000}
              onChange={(e) => setField("budgetMax", Number(e.target.value))}
            />
            <p className="mt-1 text-xs text-ink/45">
              Home page par “What is your budget?” wali range yahan tak jayegi.
              Barhana ho to zyada number likhein, maslan 120000.
            </p>
          </div>
          <div className="min-w-0">
            <label className="label">Low Stock limit</label>
            <input
              type="number"
              min={0}
              max={50}
              className="input w-full min-w-0"
              value={form.lowStockThreshold ?? 4}
              onChange={(e) =>
                setField("lowStockThreshold", Number(e.target.value))
              }
            />
            <p className="mt-1 text-xs text-ink/45">
              Stock is number ya is se kam ho to laptop Low Stock mein aayega.
            </p>
          </div>
          <div className="min-w-0">
            <label className="label">16GB RAM extra price (₹)</label>
            <input type="number" min={0} step={100} className="input w-full min-w-0"
              value={form.ram16UpgradePrice ?? 4000}
              onChange={(e) => setField("ram16UpgradePrice", Number(e.target.value))} />
            <p className="mt-1 text-xs text-ink/45">8GB se 16GB karne par itna extra lagega.</p>
          </div>
          <div className="min-w-0">
            <label className="label">256GB SSD extra price (₹)</label>
            <input type="number" min={0} step={100} className="input w-full min-w-0"
              value={form.storage256UpgradePrice ?? 2500}
              onChange={(e) => setField("storage256UpgradePrice", Number(e.target.value))} />
            <p className="mt-1 text-xs text-ink/45">128GB se 256GB karne par itna extra lagega.</p>
          </div>
          <div className="min-w-0">
            <label className="label">512GB SSD extra price (₹)</label>
            <input type="number" min={0} step={100} className="input w-full min-w-0"
              value={form.storage512UpgradePrice ?? 3500}
              onChange={(e) => setField("storage512UpgradePrice", Number(e.target.value))} />
            <p className="mt-1 text-xs text-ink/45">256GB se 512GB karne par itna extra lagega.</p>
          </div>
          <div className="min-w-0">
            <label className="label">COD booking charge (₹)</label>
            <input type="number" min={0} step={10} className="input w-full min-w-0"
              value={form.codBookingFee ?? 890}
              onChange={(e) => setField("codBookingFee", Number(e.target.value))} />
            <p className="mt-1 text-xs text-ink/45">Cash on delivery par ye delivery charge pehle advance hoga.</p>
          </div>
          <div className="sm:col-span-2 min-w-0">
            <label className="label">Address</label>
            <input
              className="input w-full min-w-0"
              value={form.address}
              onChange={(e) => setField("address", e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary mt-5 w-full sm:w-auto px-7 py-3">
          Save Settings — website par lagayein
        </button>
      </form>

      <div className="space-y-6 min-w-0">
        <form onSubmit={changePw} className="min-w-0 rounded-2xl border border-ink/8 bg-white p-4 sm:p-6">
          <h3 className="font-display text-lg font-bold">Change Admin Password</h3>
          <p className="mt-1 text-xs text-ink/50">
            Protects the management dashboard behind the corner lock button.
          </p>

          <div className="mt-4 space-y-3">
            <div className="min-w-0">
              <label className="label">Current Password</label>
              <input
                type="password"
                className="input w-full min-w-0"
                value={pw.old}
                onChange={(e) => setPw({ ...pw, old: e.target.value })}
              />
            </div>
            <div className="min-w-0">
              <label className="label">New Password</label>
              <input
                type="password"
                className="input w-full min-w-0"
                value={pw.next}
                onChange={(e) => setPw({ ...pw, next: e.target.value })}
              />
            </div>
            <div className="min-w-0">
              <label className="label">Confirm New Password</label>
              <input
                type="password"
                className="input w-full min-w-0"
                value={pw.confirm}
                onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
              />
            </div>
          </div>

          {pwMsg && (
            <p
              className={cx(
                "mt-3 rounded-xl px-4 py-2.5 text-sm font-semibold",
                pwMsg.type === "ok" ? "bg-success/10 text-success" : "bg-deal/10 text-deal"
              )}
            >
              {pwMsg.text}
            </p>
          )}

          <button type="submit" className="btn-dark mt-4 w-full py-3">
            Update Password
          </button>
        </form>

        <div className="min-w-0 rounded-2xl border border-ink/8 bg-ink p-4 sm:p-6 text-white">
          <h3 className="font-display text-lg font-bold">Storage &amp; data</h3>
          <p className="mt-2 text-sm leading-relaxed text-white/60">
            Products, orders, customers and settings are stored in this browser&apos;s
            local storage. Connect a real database later without changing the
            storefront.
          </p>
          <p className="mt-3 text-xs text-white/40">
            {listProducts().length} laptops · {listOrders().length} orders ·{" "}
            {
              listProducts().filter((p) => p.stock <= lowStockThreshold())
                .length
            }{" "}
            low stock
          </p>
        </div>
      </div>
    </div>
  );
}


/* =================================================================== */
/* Offers tab — three special-offer styles (Yes/No) + free accessories */
/* =================================================================== */

function OfferToggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-paper px-4 py-3.5">
      <div className="min-w-0">
        <p className="text-sm font-bold text-ink">{label}</p>
        <p className="mt-0.5 text-xs leading-relaxed text-ink/50">{hint}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cx(
          "relative h-9 w-16 shrink-0 rounded-full transition",
          checked ? "bg-[#FDA739]" : "bg-ink/20"
        )}
      >
        <span
          className={cx(
            "absolute top-1 grid h-7 w-7 place-items-center rounded-full bg-white text-[10px] font-extrabold text-ink shadow transition-all",
            checked ? "left-8" : "left-1"
          )}
        >
          {checked ? "ON" : "OFF"}
        </span>
      </button>
    </div>
  );
}

function YesNo({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex shrink-0 overflow-hidden rounded-full border-2 border-ink/15" role="group" aria-label={label}>
      {[
        { v: true, text: "Yes" },
        { v: false, text: "No" },
      ].map(({ v, text }) => (
        <button
          key={text}
          type="button"
          aria-pressed={checked === v}
          aria-label={`${label} ${text}`}
          onClick={() => onChange(v)}
          className={cx(
            "h-10 w-16 text-sm font-extrabold transition",
            checked === v
              ? v
                ? "bg-[#FDA739] text-ink"
                : "bg-ink text-white"
              : "bg-white text-ink/45 hover:bg-paper"
          )}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

function OffersTab({ bump }: { bump: () => void }) {
  const [form, setForm] = useState<Settings>(() => getSettings());
  const [saved, setSaved] = useState(false);

  const setField = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSaved(false);
  };

  const style1On = form.offerStyle1Enabled ?? form.offerEnabled !== false;
  const style2On = form.offerStyle2Enabled === true;
  const style3On = form.offerStyle3Enabled === true;
  const activeStyle = style1On ? 1 : style2On ? 2 : style3On ? 3 : null;

  const save = (e: FormEvent) => {
    e.preventDefault();
    const current = getSettings();
    const clamp = (v: unknown, max: number) =>
      Math.min(max, Math.max(0, Math.round(Number(v) || 0)));
    saveSettings({
      ...current,
      offerEnabled: activeStyle !== null,
      offerPopupEnabled: form.offerPopupEnabled !== false,
      offerStyle1Enabled: style1On,
      offerTitle: (form.offerTitle ?? "").trim() || "Special offer",
      offerDiscount: clamp(form.offerDiscount, 100000),
      offerCondition: (form.offerCondition ?? "").trim(),
      offerStyle2Enabled: style2On,
      offerStyle2Title: (form.offerStyle2Title ?? "").trim() || "Special laptop offer",
      offerStyle2Headline:
        (form.offerStyle2Headline ?? "").trim() || "Good laptops, special price",
      offerStyle2Discount: clamp(form.offerStyle2Discount, 100000),
      offerStyle2Condition: (form.offerStyle2Condition ?? "").trim(),
      offerStyle3Enabled: style3On,
      offerStyle3Title: (form.offerStyle3Title ?? "").trim() || "Big discount",
      offerStyle3Percent: clamp(form.offerStyle3Percent, 90),
      offerStyle3OriginalPrice: clamp(form.offerStyle3OriginalPrice, 1000000),
      offerStyle3Condition: (form.offerStyle3Condition ?? "").trim(),
      accessoriesEnabled: form.accessoriesEnabled !== false,
      accessoriesTitle: (form.accessoriesTitle ?? "").trim(),
      accessoriesList: (form.accessoriesList ?? "").trim(),
    });
    setForm(getSettings());
    setSaved(true);
    bump();
  };

  const blockClass = (on: boolean) =>
    cx(
      "rounded-2xl border-2 p-4 transition sm:p-5",
      on ? "border-[#FDA739] bg-[#FFF8EE]" : "border-ink/10 bg-white opacity-80"
    );

  const style3Percent = Math.min(90, Math.max(0, Math.round(Number(form.offerStyle3Percent) || 0)));
  const style3Original = Math.max(0, Math.round(Number(form.offerStyle3OriginalPrice) || 0));

  return (
    <form
      onSubmit={save}
      className="mx-auto min-w-0 max-w-3xl rounded-2xl border border-ink/8 bg-white p-4 sm:p-6"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-bold">Offers</h3>
        {saved && <span className="badge shrink-0 bg-success/10 text-success">✓ Saved</span>}
      </div>
      <p className="mt-1 text-sm leading-relaxed text-ink/60">
        Teen offer style hain. Jo style pasand ho us ko <b>Yes</b> karein, baaki ko{" "}
        <b>No</b> rakhein — wahi offer website par popup, home page aur laptop
        cards par dikhega. Teenon <b>No</b> kar dein to koi offer nahi dikhega,
        sirf normal prices dikhengi.
      </p>
      <p className="mt-2 rounded-xl bg-paper px-3.5 py-2.5 text-sm font-bold text-ink">
        {activeStyle
          ? `Abhi website par Style ${activeStyle} wala offer chalega.`
          : "Abhi koi offer nahi chalega — teenon style No hain."}
      </p>

      <div className="mt-5 space-y-4">
        {/* ---------- Style 1 ---------- */}
        <section className={blockClass(style1On)} aria-label="Offer Style 1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4 className="font-display text-base font-bold">
                Style 1 — New Year / Instagram offer
              </h4>
              <p className="mt-0.5 text-xs leading-relaxed text-ink/55">
                Neelay rang wala popup, gift aur chamak ke saath. Instagram follow
                par har laptop par discount.
              </p>
            </div>
            <YesNo
              label="Style 1 offer"
              checked={style1On}
              onChange={(v) => setField("offerStyle1Enabled", v)}
            />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label className="label">Offer ka naam (title)</label>
              <input
                className="input w-full min-w-0"
                value={form.offerTitle ?? ""}
                onChange={(e) => setField("offerTitle", e.target.value)}
                placeholder="New Year gift"
              />
              <p className="mt-1 text-xs text-ink/45">Maslan: New Year gift, Eid offer.</p>
            </div>
            <div className="min-w-0">
              <label className="label">Har laptop par kitna off (₹)</label>
              <input
                type="number" min={0} max={100000} step={50}
                className="input w-full min-w-0"
                value={form.offerDiscount ?? 1000}
                onChange={(e) => setField("offerDiscount", Number(e.target.value))}
              />
              <p className="mt-1 text-xs text-ink/45">
                Popup mein: “{formatPrice(Math.max(0, Math.round(Number(form.offerDiscount) || 0)))} off on every laptop”.
              </p>
            </div>
            <div className="min-w-0 sm:col-span-2">
              <label className="label">Offer ki shart (condition)</label>
              <input
                className="input w-full min-w-0"
                value={form.offerCondition ?? ""}
                onChange={(e) => setField("offerCondition", e.target.value)}
                placeholder="Follow @noorcomputers on Instagram to get this offer."
              />
            </div>
          </div>
          <div className="mt-4 rounded-2xl bg-ink px-5 py-4 text-center text-white">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFC978]">
              {(form.offerTitle ?? "").trim() || "Special offer"}
            </p>
            <p className="mt-1 text-xl font-extrabold">
              {formatPrice(Math.max(0, Math.round(Number(form.offerDiscount) || 0)))} off
              <span className="block text-sm font-bold text-white/80">on every laptop you choose</span>
            </p>
            <p className="mt-1.5 text-[11px] uppercase tracking-widest text-white/40">
              Style 1 preview — {style1On ? "Yes, ye chalega" : "No, band hai"}
            </p>
          </div>
        </section>

        {/* ---------- Style 2 ---------- */}
        <section className={blockClass(style2On)} aria-label="Offer Style 2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4 className="font-display text-base font-bold">
                Style 2 — Laptop special offer
              </h4>
              <p className="mt-0.5 text-xs leading-relaxed text-ink/55">
                Orange rang wala design, laptop ki picture aur alag animation ke
                saath.
              </p>
            </div>
            <YesNo
              label="Style 2 offer"
              checked={style2On}
              onChange={(v) => setField("offerStyle2Enabled", v)}
            />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label className="label">Offer ka naam (title)</label>
              <input
                className="input w-full min-w-0"
                value={form.offerStyle2Title ?? ""}
                onChange={(e) => setField("offerStyle2Title", e.target.value)}
                placeholder="Special laptop offer"
              />
            </div>
            <div className="min-w-0">
              <label className="label">Har laptop par kitna off (₹)</label>
              <input
                type="number" min={0} max={100000} step={50}
                className="input w-full min-w-0"
                value={form.offerStyle2Discount ?? 0}
                onChange={(e) => setField("offerStyle2Discount", Number(e.target.value))}
              />
              <p className="mt-1 text-xs text-ink/45">0 likhein to sirf headline dikhegi.</p>
            </div>
            <div className="min-w-0 sm:col-span-2">
              <label className="label">Bari line (headline)</label>
              <input
                className="input w-full min-w-0"
                value={form.offerStyle2Headline ?? ""}
                onChange={(e) => setField("offerStyle2Headline", e.target.value)}
                placeholder="Good laptops, special price"
              />
            </div>
            <div className="min-w-0 sm:col-span-2">
              <label className="label">Offer ki shart (condition)</label>
              <input
                className="input w-full min-w-0"
                value={form.offerStyle2Condition ?? ""}
                onChange={(e) => setField("offerStyle2Condition", e.target.value)}
                placeholder="Visit our Kurla shop or message us on WhatsApp."
              />
            </div>
          </div>
          <div className="mt-4 overflow-hidden rounded-2xl text-center text-white" style={{ background: "linear-gradient(135deg,#fb9d22,#fda739 60%,#ffc978 130%)" }}>
            <div className="px-5 py-4">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/85">
                {(form.offerStyle2Title ?? "").trim() || "Special laptop offer"}
              </p>
              <p className="mt-1 text-xl font-extrabold">
                {(form.offerStyle2Headline ?? "").trim() || "Good laptops, special price"}
              </p>
              {Number(form.offerStyle2Discount) > 0 && (
                <p className="mt-2 inline-block rounded-full bg-ink px-4 py-1 text-sm font-extrabold text-[#FFC978]">
                  {formatPrice(Math.round(Number(form.offerStyle2Discount)))} off on laptops
                </p>
              )}
              <p className="mt-1.5 text-[11px] uppercase tracking-widest text-white/70">
                Style 2 preview — {style2On ? "Yes, ye chalega" : "No, band hai"}
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Style 3 ---------- */}
        <section className={blockClass(style3On)} aria-label="Offer Style 3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h4 className="font-display text-base font-bold">
                Style 3 — Big discount (% off)
              </h4>
              <p className="mt-0.5 text-xs leading-relaxed text-ink/55">
                Coupon jaisa design, bara percent off aur kaati hui purani price.
              </p>
            </div>
            <YesNo
              label="Style 3 offer"
              checked={style3On}
              onChange={(v) => setField("offerStyle3Enabled", v)}
            />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label className="label">Offer ka naam (title)</label>
              <input
                className="input w-full min-w-0"
                value={form.offerStyle3Title ?? ""}
                onChange={(e) => setField("offerStyle3Title", e.target.value)}
                placeholder="Big discount"
              />
            </div>
            <div className="min-w-0">
              <label className="label">Kitna percent off (%)</label>
              <input
                type="number" min={0} max={90} step={1}
                className="input w-full min-w-0"
                value={form.offerStyle3Percent ?? 0}
                onChange={(e) => setField("offerStyle3Percent", Number(e.target.value))}
              />
              <p className="mt-1 text-xs text-ink/45">Maslan 20 likhein to “20% OFF” dikhega.</p>
            </div>
            <div className="min-w-0">
              <label className="label">Purani price misaal (₹, kaat kar dikhegi)</label>
              <input
                type="number" min={0} max={1000000} step={500}
                className="input w-full min-w-0"
                value={form.offerStyle3OriginalPrice ?? 0}
                onChange={(e) => setField("offerStyle3OriginalPrice", Number(e.target.value))}
              />
              <p className="mt-1 text-xs text-ink/45">0 likhein to price misaal nahi dikhegi.</p>
            </div>
            <div className="min-w-0">
              <label className="label">Offer ki shart (condition)</label>
              <input
                className="input w-full min-w-0"
                value={form.offerStyle3Condition ?? ""}
                onChange={(e) => setField("offerStyle3Condition", e.target.value)}
                placeholder="Discount on selected laptops."
              />
            </div>
          </div>
          <div className="mt-4 rounded-2xl border-[2.5px] border-dashed border-[#FB9D22] bg-[#FFF8EE] px-5 py-4 text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B95E00]">
              {(form.offerStyle3Title ?? "").trim() || "Big discount"}
            </p>
            <p className="mt-1 text-4xl font-extrabold text-ink">
              {style3Percent}% <span className="text-[#B95E00]">OFF</span>
            </p>
            {style3Original > 0 && (
              <p className="mt-1 text-base font-extrabold text-ink">
                <span className="mr-2 font-bold text-ink/40 line-through">{formatPrice(style3Original)}</span>
                {formatPrice(Math.round(style3Original * (1 - style3Percent / 100)))}
              </p>
            )}
            <p className="mt-1.5 text-[11px] uppercase tracking-widest text-ink/40">
              Style 3 preview — {style3On ? "Yes, ye chalega" : "No, band hai"}
            </p>
          </div>
        </section>
      </div>

      <div className="mt-5 space-y-3">
        <OfferToggle
          label="Offer popup — ON / OFF"
          hint="Website khulte hi offer ka popup box aayega. OFF ho to offer sirf page par dikhega, popup nahi."
          checked={form.offerPopupEnabled !== false}
          onChange={(v) => setField("offerPopupEnabled", v)}
        />
        <OfferToggle
          label="Free accessories — ON / OFF"
          hint="Har laptop ke saath free accessories wali patti home aur laptop page par dikhegi."
          checked={form.accessoriesEnabled !== false}
          onChange={(v) => setField("accessoriesEnabled", v)}
        />
      </div>

      <div className="mt-6 grid gap-4">
        <div className="min-w-0">
          <label className="label">Free accessories ka heading</label>
          <input
            className="input w-full min-w-0"
            value={form.accessoriesTitle ?? ""}
            onChange={(e) => setField("accessoriesTitle", e.target.value)}
            placeholder="7 free accessories with every laptop"
          />
        </div>
        <div className="min-w-0">
          <label className="label">Free accessories ki list</label>
          <textarea
            rows={7}
            className="input w-full min-w-0 resize-none font-mono text-sm"
            value={form.accessoriesList ?? ""}
            onChange={(e) => setField("accessoriesList", e.target.value)}
            placeholder={"Laptop bag|300\nWireless mouse|200"}
          />
          <p className="mt-1 text-xs leading-relaxed text-ink/45">
            Har line mein ek accessory likhein. Naam ke baad | laga kar us ki purani
            price likhein — wo price kaat kar FREE likha aayega. Picture lagani ho
            to ek aur | laga kar picture ka path likhein, maslan:
            Mouse|200|/images/accessories/mouse.jpg
          </p>
        </div>
      </div>

      <button type="submit" className="btn-primary mt-5 w-full px-7 py-3 sm:w-auto">
        Save Offers — website par lagayein
      </button>
    </form>
  );
}


/* =================================================================== */
/* Admin page — sticky blurred header, every main button in one line   */
/* =================================================================== */

export function Admin() {
  const [unlocked, setUnlocked] = useState(() => isAdminUnlocked());
  const [tab, setTab] = useState<TabId>("overview");
  const [tick, setTick] = useState(0);
  const [modal, setModal] = useState<{ open: boolean; edit?: Product }>({
    open: false,
  });
  const bump = () => setTick((t) => t + 1);

  const pending = useMemo(() => {
    void tick;
    return listOrders().filter((o) => o.status === "Pending").length;
  }, [tick]);

  const lowCount = useMemo(() => {
    void tick;
    const threshold = lowStockThreshold();
    return listProducts().filter((p) => p.stock <= threshold).length;
  }, [tick]);

  useEffect(() => {
    if (!unlocked) setTab("overview");
  }, [unlocked]);

  if (!unlocked) return <AdminGateScreen onSuccess={() => setUnlocked(true)} />;

  const logout = () => {
    lockAdmin();
    setUnlocked(false);
  };

  const openAdd = () => {
    setTab("add");
    setModal({ open: true });
  };
  const openEdit = (product: Product) => setModal({ open: true, edit: product });
  const selectTab = (id: TabId) => {
    if (id === "add") return openAdd();
    setTab(id);
  };
  const tabTitle = TABS.find((t) => t.id === tab)?.label ?? "Dashboard";

  return (
    <div className="nc-admin min-h-screen w-full overflow-x-clip bg-paper">
      {/* Sticky header: buttons stay visible, background blurs on scroll */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/75 shadow-[0_8px_30px_-18px_rgba(8,33,74,0.45)] backdrop-blur-xl">
        <div className="mx-auto w-full max-w-7xl px-3 sm:px-5 lg:px-7">
          <div className="flex items-center gap-2 pt-3 sm:gap-3">
            <div className="shrink-0">
              <Logo compact />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate font-display text-base font-bold sm:text-lg">
                {tabTitle}
              </h1>
              <p className="hidden truncate text-xs text-ink/50 sm:block">
                Noor Computers management ·{" "}
                {new Date().toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
            <Link
              to="/"
              className="btn-outline hidden min-h-[44px] shrink-0 px-4 py-2.5 text-sm sm:flex"
            >
              <Store size={15} /> View Store
            </Link>
            <Link
              to="/"
              aria-label="View storefront"
              title="View storefront"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-ink/12 bg-white/70 text-ink sm:hidden"
            >
              <ExternalLink size={17} />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-white transition hover:bg-ink-700"
              title="Lock dashboard"
              aria-label="Lock dashboard"
            >
              <Lock size={16} />
            </button>
          </div>

          {/* Every main button, one line, always visible */}
          <nav
            aria-label="Admin sections"
            className="nc-admin-nav -mx-3 grid grid-cols-7 gap-1 px-3 pb-3 pt-2.5 sm:-mx-5 sm:flex sm:gap-1.5 sm:overflow-x-auto sm:px-5 lg:-mx-7 lg:px-7"
          >
            {TABS.map(({ id, label, short, icon: Icon }) => {
              const badge =
                id === "orders" && pending > 0
                  ? pending
                  : id === "lowstock" && lowCount > 0
                    ? lowCount
                    : 0;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectTab(id)}
                  aria-current={tab === id ? "page" : undefined}
                  aria-label={label}
                  className={cx(
                    "relative flex min-h-[52px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 py-1.5 text-center text-[9.5px] font-bold leading-tight tracking-[-0.02em] transition sm:min-h-[48px] sm:shrink-0 sm:flex-row sm:gap-2 sm:whitespace-nowrap sm:rounded-full sm:px-4 sm:py-2.5 sm:text-sm",
                    tab === id
                      ? "bg-[#FDA739] text-ink shadow-[0_8px_20px_-8px_rgba(251,157,34,0.8)]"
                      : "bg-white/70 text-ink/65 ring-1 ring-ink/10 hover:bg-white hover:text-ink"
                  )}
                >
                  <Icon size={16} className="shrink-0" />
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                  {badge > 0 && (
                    <span
                      className={cx(
                        "absolute -right-0.5 -top-1 grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] font-extrabold sm:static sm:px-1.5",
                        tab === id ? "bg-ink text-white" : "bg-[#FDA739] text-ink"
                      )}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl min-w-0 px-3 py-5 sm:px-5 sm:py-6 lg:px-7 lg:py-8">
        {tab === "overview" && <OverviewTab key={tick} onTab={selectTab} />}
        {tab === "orders" && <OrdersTab key={tick} bump={bump} />}
        {tab === "inventory" && (
          <InventoryTab key={tick} bump={bump} onAdd={openAdd} onEdit={openEdit} />
        )}
        {tab === "add" && <AddTab onAdd={openAdd} />}
        {tab === "settings" && <SettingsTab key={tick} bump={bump} />}
        {tab === "offers" && <OffersTab key={tick} bump={bump} />}
        {tab === "lowstock" && (
          <LowStockTab key={tick} bump={bump} onEdit={openEdit} />
        )}
      </main>

      {modal.open && (
        <ProductModal
          initial={modal.edit}
          onClose={() => setModal({ open: false })}
          onSaved={() => {
            setModal({ open: false });
            setTab("inventory");
            bump();
          }}
        />
      )}
    </div>
  );
}

export default Admin;
