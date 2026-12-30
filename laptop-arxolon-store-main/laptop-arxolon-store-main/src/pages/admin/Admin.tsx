import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BadgePercent,
  ExternalLink,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  Search,
  Settings as SettingsIcon,
  ShoppingCart,
  Store,
  HandCoins,
  Wrench,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";
import Logo from "../../components/Logo";
import {
  changeAdminPassword,
  deleteEnquiry,
  deleteMessage,
  deleteOrder,
  deleteProduct,
  getSettings,
  isAdminUnlocked,
  listEnquiries,
  listMessages,
  listOrders,
  listProducts,
  lockAdmin,
  markEnquiryRead,
  markMessageRead,
  requestAdminResetCode,
  resetAdminPasswordWithCode,
  saveProduct,
  saveSettings,
  unlockAdmin,
  updateEnquiryStatus,
  updateOrderStatus,
} from "../../api/store";
import { cx, formatDate, formatDateTime, formatPrice } from "../../lib/format";
import { BRANDS, CATEGORIES } from "../../data/seed";
import type { Enquiry, EnquiryKind, EnquiryStatus, Order, OrderStatus, Product, Settings } from "../../types";
import { ENQUIRY_STATUSES, ORDER_STATUSES } from "../../types";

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

const PAYMENT_LABEL: Record<string, string> = { whatsapp: "WhatsApp enquiry" };

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products & Stock", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "sell", label: "Sell Enquiries", icon: HandCoins },
  { id: "repair", label: "Repair Enquiries", icon: Wrench },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "settings", label: "Settings", icon: SettingsIcon },
] as const;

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
    <div className="grid min-h-screen w-full overflow-x-hidden place-items-center bg-ink px-4 py-6">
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
          <span className="absolute right-5 sm:right-6 top-6 grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
            <Lock size={22} className="text-neon" />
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
      setError("Upload or paste an image URL.");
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
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper transition hover:bg-ink hover:text-white"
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
              <label className="label">Price (₹) *</label>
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
              <label className="label">Old Price / Discount Price (₹)</label>
              <input
                type="number" min={0} className="input w-full min-w-0"
                value={draft.compareAtPrice || ""}
                onChange={(e) => setField("compareAtPrice", Number(e.target.value))}
                placeholder="e.g. 36000"
              />
              <p className="mt-1 text-xs text-ink/45">Manager yahan purani/high price likhe. Neeche No select ho to ye price cross karke new price dikhegi.</p>
            </div>
            <div className="min-w-0">
              <label className="label">Direct Price? Yes / No</label>
              <select className="input w-full min-w-0" value={draft.showCompare}
                onChange={(e) => setField("showCompare", e.target.value as "yes" | "no")}>
                <option value="yes">Yes — sirf direct price dikhao</option>
                <option value="no">No — purani price cross + new price dikhao</option>
              </select>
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
            <label className="label">Product Image *</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-xl border border-ink/10 bg-paper">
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
                  className="btn-outline px-4 py-2 text-sm"
                  disabled={uploading}
                >
                  {uploading ? "Processing…" : "Upload from device"}
                </button>
                <input
                  className="input w-full min-w-0"
                  value={draft.image.startsWith("data:") ? "" : draft.image}
                  onChange={(e) => setField("image", e.target.value)}
                  placeholder="…or paste an image URL (https://…)"
                />
                <p className="text-[11px] text-ink/45">
                  Uploaded images are compressed automatically and stored with the
                  product.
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
  const sellEnquiries = listEnquiries("sell");
  const repairEnquiries = listEnquiries("repair");
  const pending = orders.filter((o) => o.status === "Pending");
  const revenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.total, 0);
  const lowStock = products.filter((p) => p.stock <= 4);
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
          { label: "New Orders", value: pending.length, tab: "orders" as TabId, icon: ShoppingCart, tone: "bg-accent/10 text-accent" },
          { label: "Sell Enquiries", value: sellEnquiries.length, tab: "sell" as TabId, icon: HandCoins, tone: "bg-success/10 text-success" },
          { label: "Repair Enquiries", value: repairEnquiries.length, tab: "repair" as TabId, icon: Wrench, tone: "bg-ink/5 text-ink" },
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
            <h3 className="font-display font-bold">Low Stock Alert</h3>
            <button
              type="button"
              onClick={() => onTab("products")}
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
              {lowStock.map((p) => (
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
/* Products tab                                                        */
/* =================================================================== */

function ProductsTab({ bump }: { bump: () => void }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<{ open: boolean; edit?: Product }>({ open: false });

  const products = listProducts();
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (p: Product) => {
    if (window.confirm(`Delete "${p.name}" from the store? This cannot be undone.`)) {
      deleteProduct(p.id);
      bump();
    }
  };

  return (
    <div className="min-w-0 rounded-2xl border border-ink/8 bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-ink/8 px-4 sm:px-5 py-4">
        <div className="relative w-full sm:w-auto sm:min-w-52 flex-1 min-w-0">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/35"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products…"
            className="input w-full min-w-0 !py-2.5 pl-9"
          />
        </div>
        <span className="text-xs font-bold text-ink/45">{products.length} products</span>
        <button
          type="button"
          onClick={() => setModal({ open: true })}
          className="btn-primary w-full sm:w-auto justify-center px-5 py-2.5 text-sm"
        >
          <Plus size={16} /> Add New Laptop
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-ink/8 text-left text-xs font-bold uppercase tracking-wider text-ink/45">
              <th className="px-5 py-3">Product</th>
              <th className="px-3 py-3">Category</th>
              <th className="px-3 py-3">Price</th>
              <th className="px-3 py-3">Stock</th>
              <th className="px-3 py-3">Flags</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/6">
            {filtered.map((p) => (
              <tr key={p.id} className="transition hover:bg-paper/60">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image}
                      alt=""
                      className="h-11 w-11 shrink-0 rounded-lg border border-ink/8 object-cover"
                    />
                    <div className="min-w-0">
                      <p className="text-clamp-2 max-w-56 text-sm font-bold leading-tight">
                        {p.name}
                      </p>
                      <p className="text-xs text-ink/50">{p.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-xs font-semibold text-ink/60">{p.category}</td>
                <td className="px-3 py-3 text-sm font-bold">
                  {formatPrice(p.price)}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={cx(
                      "badge",
                      p.stock === 0
                        ? "bg-deal/12 text-deal"
                        : p.stock <= 4
                          ? "bg-gold/15 text-gold"
                          : "bg-success/12 text-success"
                    )}
                  >
                    {p.stock}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <div className="flex gap-1">
                    {p.featured && (
                      <span className="badge bg-accent/10 text-accent">Featured</span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setModal({ open: true, edit: p })}
                      className="grid h-10 w-10 place-items-center rounded-lg border border-ink/10 text-ink/60 transition hover:border-accent hover:text-accent"
                      aria-label="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p)}
                      className="grid h-10 w-10 place-items-center rounded-lg border border-ink/10 text-ink/60 transition hover:border-deal hover:text-deal"
                      aria-label="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-sm text-ink/45">
                  No products match &quot;{search}&quot;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modal.open && (
        <ProductModal
          initial={modal.edit}
          onClose={() => setModal({ open: false })}
          onSaved={() => {
            setModal({ open: false });
            bump();
          }}
        />
      )}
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
                "rounded-full px-3.5 py-2 text-xs font-bold transition",
                filter === s ? "bg-ink text-white" : "bg-paper text-ink/60 hover:text-ink"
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
/* Sell / Repair enquiries tab                                         */
/* =================================================================== */

function EnquiriesTab({ kind, bump }: { kind: EnquiryKind; bump: () => void }) {
  const enquiries = listEnquiries(kind);
  const title = kind === "sell" ? "Sell" : "Repair";
  if (enquiries.length === 0) {
    return (
      <div className="rounded-2xl border border-ink/8 bg-white px-6 py-14 text-center">
        {kind === "sell" ? (
          <HandCoins size={30} className="mx-auto text-ink/25" />
        ) : (
          <Wrench size={30} className="mx-auto text-ink/25" />
        )}
        <p className="mt-3 font-display font-bold">No {title.toLowerCase()} enquiries yet</p>
        <p className="mt-1 text-sm text-ink/50">
          {title} form submissions from customers will land here.
        </p>
      </div>
    );
  }
  const rows = (e: Enquiry): [string, string][] =>
    kind === "sell"
      ? [
          ["Laptop", `${e.brand} ${e.model}`],
          ...(e.generation ? [["Generation", e.generation] as [string, string]] : []),
          ...(e.boughtPrice ? [["Bought for", e.boughtPrice] as [string, string]] : []),
          ...(e.expectedPrice ? [["Wants approx", e.expectedPrice] as [string, string]] : []),
          ...(e.condition ? [["Condition", e.condition] as [string, string]] : []),
        ]
      : [
          ["Laptop", `${e.brand} ${e.model}`],
          ...(e.issue ? [["Issue", e.issue] as [string, string]] : []),
          ...(e.desiredDays ? [["Repair chahiye", `${e.desiredDays} din mein`] as [string, string]] : []),
        ];
  return (
    <div className="space-y-4 min-w-0">
      <p className="text-sm font-bold text-ink/50">
        {enquiries.length} {title.toLowerCase()} enquir{enquiries.length === 1 ? "y" : "ies"} ·{" "}
        {enquiries.filter((e) => e.status === "New").length} new
      </p>
      {enquiries.map((e) => (
        <div
          key={e.id}
          className={cx(
            "min-w-0 rounded-2xl border bg-white p-4 sm:p-5",
            e.read ? "border-ink/8" : "border-accent/40 ring-2 ring-accent/10"
          )}
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">
                {e.name}
                {!e.read && <span className="badge ml-2 bg-accent/10 text-accent">New</span>}
              </p>
              <p className="break-all text-xs text-ink/50">
                {e.phone} · {formatDateTime(e.createdAt)}
              </p>
            </div>
            <select
              value={e.status}
              onChange={(ev) => {
                updateEnquiryStatus(e.id, ev.target.value as EnquiryStatus);
                bump();
              }}
              className="shrink-0 rounded-xl border border-ink/10 bg-white px-3 py-2 text-base font-bold outline-none lg:text-sm"
              aria-label="Enquiry status"
            >
              {ENQUIRY_STATUSES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
          <dl className="mt-3 grid gap-2 rounded-xl bg-paper p-4 text-sm sm:grid-cols-2">
            {rows(e).map(([k, v]) => (
              <div key={k} className="min-w-0">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/45">{k}</dt>
                <dd className="break-words font-semibold text-ink/80">{v}</dd>
              </div>
            ))}
            {e.details && (
              <div className="min-w-0 sm:col-span-2">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-ink/45">Details</dt>
                <dd className="whitespace-pre-line break-words text-ink/70">{e.details}</dd>
              </div>
            )}
          </dl>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={`https://wa.me/${e.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello ${e.name}, Noor Computers here — about your ${title.toLowerCase()} enquiry for ${e.brand} ${e.model}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary px-4 py-2 text-xs"
            >
              WhatsApp customer
            </a>
            {!e.read && (
              <button type="button" onClick={() => { markEnquiryRead(e.id); bump(); }} className="btn-outline px-4 py-2 text-xs">
                Mark read
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Delete this enquiry?")) {
                  deleteEnquiry(e.id);
                  bump();
                }
              }}
              className="grid h-9 w-9 place-items-center rounded-lg border border-ink/10 text-ink/50 transition hover:border-deal hover:text-deal"
              aria-label="Delete enquiry"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =================================================================== */
/* Messages tab                                                        */
/* =================================================================== */

function MessagesTab({ bump }: { bump: () => void }) {
  const messages = listMessages();

  if (messages.length === 0) {
    return (
      <div className="rounded-2xl border border-ink/8 bg-white px-6 py-14 text-center">
        <MessageSquare size={30} className="mx-auto text-ink/25" />
        <p className="mt-3 font-display font-bold">No messages yet</p>
        <p className="mt-1 text-sm text-ink/50">
          Contact-form submissions from customers will land here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 min-w-0">
      {messages.map((m) => (
        <div
          key={m.id}
          className={cx(
            "min-w-0 rounded-2xl border bg-white p-4 sm:p-5",
            m.read ? "border-ink/8" : "border-accent/40 ring-2 ring-accent/10"
          )}
        >
          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-bold truncate">
                {m.name}
                {!m.read && (
                  <span className="badge ml-2 bg-accent/10 text-accent">New</span>
                )}
              </p>
              <p className="text-xs text-ink/50 break-all">
                {m.email}
                {m.phone ? ` · ${m.phone}` : ""} · {formatDateTime(m.createdAt)}
              </p>
            </div>
            <div className="flex gap-2">
              {!m.read && (
                <button
                  type="button"
                  onClick={() => {
                    markMessageRead(m.id);
                    bump();
                  }}
                  className="btn-outline px-4 py-2 text-xs"
                >
                  Mark read
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Delete this message?")) {
                    deleteMessage(m.id);
                    bump();
                  }
                }}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-ink/10 text-ink/50 transition hover:border-deal hover:text-deal"
                aria-label="Delete"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
          <p className="mt-3 text-sm font-bold break-words">{m.subject}</p>
          <p className="mt-1.5 whitespace-pre-line break-words text-sm leading-relaxed text-ink/65">
            {m.body}
          </p>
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
    saveSettings(form);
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
          <h3 className="font-display text-lg font-bold">Store Information</h3>
          {saved && (
            <span className="badge shrink-0 bg-success/10 text-success">✓ Saved</span>
          )}
        </div>
        <p className="mt-1 text-xs text-ink/50">
          Shown across the storefront, footer and checkout.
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
            <label className="label">Phone</label>
            <input
              className="input w-full min-w-0"
              value={form.phone}
              onChange={(e) => setField("phone", e.target.value)}
            />
          </div>
          <div className="min-w-0">
            <label className="label">WhatsApp</label>
            <input
              className="input w-full min-w-0"
              value={form.whatsapp}
              onChange={(e) => setField("whatsapp", e.target.value)}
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
            <label className="label">Address</label>
            <input
              className="input w-full min-w-0"
              value={form.address}
              onChange={(e) => setField("address", e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary mt-5 w-full sm:w-auto px-7 py-3">
          Save Store Settings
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
            Products, orders, customers and messages are stored in this browser&apos;s
            local storage. Connect a real database later without changing the
            storefront.
          </p>
          <p className="mt-3 text-xs text-white/40">
            {listProducts().length} products · {listOrders().length} orders ·{" "}
            {listMessages().length} messages
          </p>
        </div>
      </div>
    </div>
  );
}

/* =================================================================== */
/* Admin page                                                          */
/* =================================================================== */

export function Admin() {
  const [unlocked, setUnlocked] = useState(() => isAdminUnlocked());
  const [tab, setTab] = useState<TabId>("overview");
  const [tick, setTick] = useState(0);
  const bump = () => setTick((t) => t + 1);

  const unread = useMemo(() => {
    void tick;
    return listMessages().filter((m) => !m.read).length;
  }, [tick]);

  const pending = useMemo(() => {
    void tick;
    return listOrders().filter((o) => o.status === "Pending").length;
  }, [tick]);

  const newSell = useMemo(() => {
    void tick;
    return listEnquiries("sell").filter((e) => e.status === "New").length;
  }, [tick]);

  const newRepair = useMemo(() => {
    void tick;
    return listEnquiries("repair").filter((e) => e.status === "New").length;
  }, [tick]);

  useEffect(() => {
    if (!unlocked) {
      setTab("overview");
    }
  }, [unlocked]);

  if (!unlocked) return <AdminGateScreen onSuccess={() => setUnlocked(true)} />;

  const logout = () => {
    lockAdmin();
    setUnlocked(false);
  };

  const tabTitle = TABS.find((t) => t.id === tab)?.label ?? "Dashboard";

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-paper">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-ink text-white lg:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <Logo inverted />
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cx(
                "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition",
                tab === id
                  ? "bg-accent text-white shadow-lg shadow-accent/30"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon size={17} />
              {label}
              {id === "orders" && pending > 0 && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-deal px-1.5 text-[10px] font-bold">
                  {pending}
                </span>
              )}
              {id === "sell" && newSell > 0 && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-success px-1.5 text-[10px] font-bold text-white">
                  {newSell}
                </span>
              )}
              {id === "repair" && newRepair > 0 && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[10px] font-bold text-white">
                  {newRepair}
                </span>
              )}
              {id === "messages" && unread > 0 && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1.5 text-[10px] font-bold text-ink">
                  {unread}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="space-y-1 border-t border-white/10 p-3">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/60 transition hover:bg-white/5 hover:text-white"
          >
            <ExternalLink size={17} /> View storefront
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/60 transition hover:bg-deal/20 hover:text-deal"
          >
            <LogOut size={17} /> Lock dashboard
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1 overflow-x-hidden">
        <header className="sticky top-0 z-30 border-b border-ink/8 bg-white/95 backdrop-blur">
          <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-3.5 md:px-7">
            <div className="shrink-0 lg:hidden">
              <Logo compact />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate font-display text-base sm:text-lg font-bold md:text-xl">
                {tabTitle}
              </h1>
              <p className="hidden text-xs text-ink/50 sm:block">
                Noor Computers management ·{" "}
                {new Date().toLocaleDateString("en-GB", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <select
              value={tab}
              onChange={(e) => setTab(e.target.value as TabId)}
              className="max-w-[150px] sm:max-w-none shrink-0 rounded-xl border border-ink/10 bg-white px-2.5 sm:px-3 py-2 text-base lg:text-sm font-bold outline-none lg:hidden"
            >
              {TABS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>

            <Link to="/" className="btn-outline hidden px-4 py-2.5 text-sm sm:flex">
              <Store size={15} /> View Store
            </Link>
            <button
              type="button"
              onClick={logout}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-white transition hover:bg-deal"
              title="Lock dashboard"
            >
              <Lock size={16} />
            </button>
          </div>
        </header>

        <div className="min-w-0 px-3 sm:px-4 py-5 sm:py-6 md:px-7 md:py-8">
          {tab === "overview" && <OverviewTab onTab={setTab} />}
          {tab === "products" && <ProductsTab key={tick} bump={bump} />}
          {tab === "orders" && <OrdersTab key={tick} bump={bump} />}
          {tab === "sell" && <EnquiriesTab kind="sell" key={tick} bump={bump} />}
          {tab === "repair" && <EnquiriesTab kind="repair" key={tick} bump={bump} />}
          {tab === "messages" && <MessagesTab key={tick} bump={bump} />}
          {tab === "settings" && <SettingsTab key={tick} bump={bump} />}
        </div>
      </div>
    </div>
  );
}

export default Admin;