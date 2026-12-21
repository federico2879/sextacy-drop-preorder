import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import CartIcon from "@/components/CartIcon";
import { PREORDER_ENABLED } from "@/lib/preorder";
import Hero from "@/components/Hero";
import MerchPreview from "@/components/MerchPreview";
import Footer from "@/components/Footer";

const Index = () => {
  const { clearCart } = useCart();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const completed = params.get("preorder-complete");
    try {
      if (completed && sessionStorage.getItem("sextacy-drop02-pending") === completed) {
        clearCart();
        sessionStorage.removeItem("sextacy-drop02-pending");
        params.delete("preorder-complete");
        history.replaceState(null, "", location.pathname + (params.size ? "?" + params.toString() : "") + location.hash);
      }
    } catch {}
  }, [clearCart]);
  return (
    <main className="min-h-screen">
      {PREORDER_ENABLED && <CartIcon />}
      <Hero />
      <MerchPreview />
      <Footer />
    </main>
  );
};

export default Index;
