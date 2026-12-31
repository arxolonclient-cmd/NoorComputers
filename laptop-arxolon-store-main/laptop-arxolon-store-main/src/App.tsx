import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import BottomNav from "./components/BottomNav";
import Splash from "./components/Splash";
import WhatsAppFloat from "./components/WhatsAppFloat";
import OfferPopup, { RentalPopup } from "./components/OfferPopup";
import Toasts from "./components/Toasts";
import { CompareBar, QuizSheet, TrackSheet } from "./components/Sheets";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Wishlist from "./pages/Wishlist";
import Compare from "./pages/Compare";
import Profile from "./pages/Profile";
import { AboutPage, ContactPage, FaqPage, TermsPage, WarrantyPage } from "./pages/Info";
import Admin from "./pages/admin/Admin";
import { RentalPage } from "./pages/Rental";
import NotFound from "./pages/NotFound";
import "./public.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function StoreShell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <div className={`${isAdmin ? "" : "nc-public"} flex min-h-screen w-full flex-col overflow-x-clip`}>
      <ScrollToTop />
      {!isAdmin && <Splash />}
      {!isAdmin && <Header />}
      <main className="min-w-0 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/laptops" element={<Navigate to="/shop" replace />} />
          <Route path="/laptops-for-students" element={<Navigate to="/shop?use=student" replace />} />
          <Route path="/laptops-for-office" element={<Navigate to="/shop?use=office" replace />} />
          <Route path="/laptops-for-coding" element={<Navigate to="/shop?use=coding" replace />} />
          <Route path="/laptops-for-design" element={<Navigate to="/shop?use=coding" replace />} />
          <Route path="/laptops-for-gaming" element={<Navigate to="/shop?use=coding" replace />} />
          <Route path="/laptops-for-everyday-use" element={<Navigate to="/shop?use=office" replace />} />
          <Route path="/dell-laptops" element={<Navigate to="/shop?brand=Dell" replace />} />
          <Route path="/hp-laptops" element={<Navigate to="/shop?brand=HP" replace />} />
          <Route path="/lenovo-laptops" element={<Navigate to="/shop?brand=Lenovo" replace />} />
          <Route path="/laptops-under-20000" element={<Navigate to="/shop?max=20000" replace />} />
          <Route path="/laptops-under-25000" element={<Navigate to="/shop?max=25000" replace />} />
          <Route path="/laptops-under-30000" element={<Navigate to="/shop?max=30000" replace />} />
          <Route path="/laptops-under-40000" element={<Navigate to="/shop?max=40000" replace />} />
          <Route path="/touchscreen-laptops" element={<Navigate to="/shop?q=touch" replace />} />
          <Route path="/core-i5-laptops" element={<Navigate to="/shop?cpu=Core%20i5" replace />} />
          <Route path="/core-i7-laptops" element={<Navigate to="/shop?cpu=Core%20i7" replace />} />
          <Route path="/12th-gen-laptops" element={<Navigate to="/shop?q=12th" replace />} />
          <Route path="/16gb-ram-laptops" element={<Navigate to="/shop?ram=16GB%20RAM" replace />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success/:id" element={<OrderSuccess />} />
          <Route path="/orders" element={<MyOrders />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/warranty" element={<WarrantyPage />} />
          <Route path="/policies" element={<WarrantyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/rental" element={<RentalPage />} />
          {/* Old extra public pages are removed from the site (sample has
              no Sell/Repair/Store). Old links land on the laptops page.
              Admin data/tabs/storage for enquiries are untouched. */}
          <Route path="/sell" element={<Navigate to="/shop" replace />} />
          <Route path="/repair" element={<Navigate to="/shop" replace />} />
          <Route path="/store" element={<Navigate to="/contact" replace />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <CartDrawer />}
      {!isAdmin && <TrackSheet />}
      {!isAdmin && <QuizSheet />}
      {!isAdmin && <CompareBar />}
      {!isAdmin && <OfferPopup />}
      {!isAdmin && <RentalPopup />}
      {!isAdmin && <WhatsAppFloat />}
      {!isAdmin && <BottomNav />}
      <Toasts />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <StoreShell />
    </BrowserRouter>
  );
}

export default App;
