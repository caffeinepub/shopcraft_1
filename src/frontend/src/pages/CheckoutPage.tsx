import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/contexts/CartContext";
import { useShop } from "@/contexts/ShopContext";
import type { Order } from "@/contexts/ShopContext";
import { ArrowLeft, CreditCard, Loader2, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type Page =
  | "home"
  | "products"
  | "checkout"
  | "confirmation"
  | "orders"
  | "admin";

interface CheckoutPageProps {
  onNavigate: (page: Page) => void;
  onOrderPlaced: (order: Order) => void;
}

function formatPrice(cents: number) {
  return `NRS ${Math.round(cents / 100).toLocaleString("en-NP")}`;
}

export default function CheckoutPage({
  onNavigate,
  onOrderPlaced,
}: CheckoutPageProps) {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { products, addOrder } = useShop();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const enriched = cartItems.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.productId),
  }));

  const shipping = cartTotal >= 5000 ? 0 : 599;
  const total = cartTotal + shipping;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address) {
      toast.error("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    // Simulate a network call
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const order: Order = {
      id: `SC-${Date.now()}`,
      date: new Date().toISOString(),
      items: enriched.map(({ productId, qty, product }) => ({
        productId,
        productName: product?.name ?? "Unknown",
        qty,
        unitPrice: product?.price ?? 0,
      })),
      total,
      status: "Processing",
      customerName: form.name,
      customerEmail: form.email,
      shippingAddress: form.address,
    };

    addOrder(order);
    onOrderPlaced(order);
    clearCart();
    toast.success("Order placed successfully! 🎉");
    setSubmitting(false);
    onNavigate("confirmation");
  };

  if (cartItems.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-center gap-4">
        <ShoppingBag className="w-16 h-16 text-muted-foreground" />
        <h2 className="font-display text-2xl font-bold">Your cart is empty</h2>
        <Button onClick={() => onNavigate("products")} variant="outline">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Continue Shopping
        </Button>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        type="button"
        onClick={() => onNavigate("products")}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to shopping
      </button>

      <h1 className="font-display text-3xl font-bold text-foreground mb-8">
        Checkout
      </h1>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Form */}
        <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card">
          <div className="flex items-center gap-2 mb-6">
            <CreditCard className="w-5 h-5 text-amber-shop-dark" />
            <h2 className="font-display text-xl font-semibold">
              Shipping Details
            </h2>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Jane Smith"
                required
                className="h-11"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="jane@example.com"
                required
                className="h-11"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="address">Shipping Address</Label>
              <Textarea
                id="address"
                value={form.address}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, address: e.target.value }))
                }
                placeholder="123 Main Street, City, State, ZIP"
                required
                rows={3}
                className="resize-none"
              />
            </div>

            <Separator />

            <Button
              type="submit"
              disabled={submitting}
              className="w-full bg-foreground hover:bg-shop-amber hover:text-foreground text-primary-foreground font-semibold h-12 rounded-lg transition-colors duration-200 text-base"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Placing Order...
                </>
              ) : (
                <>Place Order — {formatPrice(total)}</>
              )}
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              This is a demo store. No real payment will be processed.
            </p>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card">
          <h2 className="font-display text-xl font-semibold mb-6">
            Order Summary
          </h2>
          <div className="space-y-4 mb-6">
            {enriched.map(({ productId, qty, product }) => {
              if (!product) return null;
              return (
                <div key={productId} className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm line-clamp-1">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">Qty: {qty}</p>
                    <p className="font-semibold text-sm mt-1">
                      {formatPrice(product.price * qty)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <Separator />
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span
                className={shipping === 0 ? "text-emerald-600 font-medium" : ""}
              >
                {shipping === 0 ? "Free" : formatPrice(shipping)}
              </span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-muted-foreground">
                Add {formatPrice(5000 - cartTotal)} more for free shipping
              </p>
            )}
            {/* Free shipping note */}
            <Separator />
            <div className="flex justify-between font-bold">
              <span className="font-display text-base">Total</span>
              <span className="font-display text-xl">{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
