import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/contexts/CartContext";
import { ShopProvider } from "@/contexts/ShopContext";
import type { Order } from "@/contexts/ShopContext";
import AdminPage from "@/pages/AdminPage";
import CheckoutPage from "@/pages/CheckoutPage";
import HomePage from "@/pages/HomePage";
import OrderConfirmationPage from "@/pages/OrderConfirmationPage";
import OrdersPage from "@/pages/OrdersPage";
import ProductsPage from "@/pages/ProductsPage";
import { useState } from "react";

export type Page =
  | "home"
  | "products"
  | "checkout"
  | "confirmation"
  | "orders"
  | "admin";

function AppInner() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOrderPlaced = (order: Order) => {
    setLastOrder(order);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={navigate} />
      <div className="flex-1">
        {currentPage === "home" && <HomePage onNavigate={navigate} />}
        {currentPage === "products" && <ProductsPage />}
        {currentPage === "checkout" && (
          <CheckoutPage
            onNavigate={navigate}
            onOrderPlaced={handleOrderPlaced}
          />
        )}
        {currentPage === "confirmation" && (
          <OrderConfirmationPage onNavigate={navigate} lastOrder={lastOrder} />
        )}
        {currentPage === "orders" && <OrdersPage onNavigate={navigate} />}
        {currentPage === "admin" && <AdminPage />}
      </div>
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <CartProvider>
        <AppInner />
      </CartProvider>
    </ShopProvider>
  );
}
