import { useCart } from "@/contexts/CartContext";
import { Package, ShieldCheck, ShoppingCart, Store } from "lucide-react";
import { useState } from "react";
import CartSheet from "./CartSheet";

type Page =
  | "home"
  | "products"
  | "checkout"
  | "confirmation"
  | "orders"
  | "admin";

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const { cartCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  const navLinks: { label: string; page: Page }[] = [
    { label: "All", page: "products" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-40 w-full bg-card/95 backdrop-blur-sm border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Logo */}
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="flex items-center gap-2 group flex-shrink-0"
            >
              <div className="w-8 h-8 bg-foreground rounded-sm flex items-center justify-center group-hover:bg-shop-amber transition-colors duration-200">
                <Store className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-foreground">
                Shop<span className="text-amber-shop">Craft</span>
              </span>
            </button>

            {/* Center nav */}
            <div className="hidden md:flex items-center gap-1">
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === "home"
                    ? "bg-foreground text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                Home
              </button>
              {navLinks.map(({ label, page }) => (
                <button
                  type="button"
                  key={page}
                  onClick={() => onNavigate(page)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === page
                      ? "bg-foreground text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onNavigate("orders")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === "orders"
                    ? "bg-foreground text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                My Orders
              </button>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate("admin")}
                className={`hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === "admin"
                    ? "bg-foreground text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span className="hidden lg:inline">Admin</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("orders")}
                className="flex sm:hidden items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <Package className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="relative flex items-center gap-2 px-3 py-2 bg-foreground text-primary-foreground rounded-md hover:bg-shop-amber hover:text-foreground transition-colors duration-200"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline text-sm font-medium">
                  Cart
                </span>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-shop-amber text-foreground text-xs font-bold rounded-full flex items-center justify-center leading-none border-2 border-card">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <CartSheet
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          onNavigate("checkout");
        }}
      />
    </>
  );
}
