import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Order } from "@/contexts/ShopContext";
import { ArrowRight, CheckCircle2, Package } from "lucide-react";

type Page =
  | "home"
  | "products"
  | "checkout"
  | "confirmation"
  | "orders"
  | "admin";

interface OrderConfirmationPageProps {
  onNavigate: (page: Page) => void;
  lastOrder: Order | null;
}

function formatPrice(cents: number) {
  return `NRS ${Math.round(cents / 100).toLocaleString("en-NP")}`;
}

export default function OrderConfirmationPage({
  onNavigate,
  lastOrder,
}: OrderConfirmationPageProps) {
  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <div className="bg-card rounded-2xl border border-border shadow-card p-8 sm:p-12 text-center">
        {/* Success icon */}
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-emerald-600" />
        </div>

        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Order Placed!
        </h1>
        <p className="text-muted-foreground mb-2">
          Thank you for your purchase. We&apos;ll send you a confirmation email
          soon.
        </p>

        {lastOrder && (
          <p className="text-sm font-medium text-amber-shop-dark mb-8">
            Order ID: {lastOrder.id}
          </p>
        )}

        {lastOrder && (
          <div className="text-left bg-muted/50 rounded-xl p-5 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-4 h-4 text-muted-foreground" />
              <p className="font-display font-semibold text-sm">
                Order Summary
              </p>
            </div>
            <div className="space-y-3">
              {lastOrder.items.map((item) => (
                <div
                  key={`${item.productId}-${item.productName}`}
                  className="flex justify-between text-sm"
                >
                  <span className="text-muted-foreground">
                    {item.productName}{" "}
                    <span className="text-foreground">× {item.qty}</span>
                  </span>
                  <span className="font-medium">
                    {formatPrice(item.unitPrice * item.qty)}
                  </span>
                </div>
              ))}
            </div>
            <Separator className="my-3" />
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span className="text-amber-shop-dark">
                {formatPrice(lastOrder.total)}
              </span>
            </div>
            {lastOrder.shippingAddress && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">
                  Shipping to:
                </p>
                <p className="text-sm text-foreground">
                  {lastOrder.customerName}
                </p>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                  {lastOrder.shippingAddress}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={() => onNavigate("orders")}
            variant="outline"
            className="flex-1 sm:flex-none"
          >
            View My Orders
          </Button>
          <Button
            onClick={() => onNavigate("products")}
            className="bg-foreground hover:bg-shop-amber hover:text-foreground text-primary-foreground transition-colors duration-200 flex-1 sm:flex-none"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </main>
  );
}
