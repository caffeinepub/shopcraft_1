import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useShop } from "@/contexts/ShopContext";
import { ArrowRight, Clock, Package, ShoppingBag } from "lucide-react";

type Page =
  | "home"
  | "products"
  | "checkout"
  | "confirmation"
  | "orders"
  | "admin";

interface OrdersPageProps {
  onNavigate: (page: Page) => void;
}

function formatPrice(cents: number) {
  return `NRS ${Math.round(cents / 100).toLocaleString("en-NP")}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const statusConfig = {
  Processing: {
    color: "bg-amber-50 text-amber-700 border-amber-200",
    dot: "bg-amber-400",
  },
  Shipped: {
    color: "bg-blue-50 text-blue-700 border-blue-200",
    dot: "bg-blue-400",
  },
  Delivered: {
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dot: "bg-emerald-400",
  },
};

export default function OrdersPage({ onNavigate }: OrdersPageProps) {
  const { orders } = useShop();

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <p className="text-sm font-medium text-amber-shop-dark uppercase tracking-widest mb-1">
          History
        </p>
        <h1 className="font-display text-4xl font-bold text-foreground">
          My Orders
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
            <ShoppingBag className="w-10 h-10 text-muted-foreground" />
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-foreground">
              No orders yet
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Start shopping to see your orders here
            </p>
          </div>
          <Button
            onClick={() => onNavigate("products")}
            className="mt-2 bg-foreground hover:bg-shop-amber hover:text-foreground text-primary-foreground transition-colors duration-200"
          >
            Browse Products
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const statusCfg = statusConfig[order.status];
            return (
              <div
                key={order.id}
                className="bg-card rounded-xl border border-border shadow-card overflow-hidden"
              >
                {/* Order header */}
                <div className="px-6 py-4 bg-muted/30 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-semibold text-foreground font-display">
                        {order.id}
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" />
                        {formatDate(order.date)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${statusCfg.color}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot}`}
                      />
                      {order.status}
                    </span>
                    <span className="font-display text-lg font-bold text-foreground">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>

                {/* Order items */}
                <div className="px-6 py-4">
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={`${item.productId}-${item.productName}`}
                        className="flex justify-between items-start gap-4 text-sm"
                      >
                        <span className="text-foreground font-medium line-clamp-1 flex-1">
                          {item.productName}
                        </span>
                        <div className="flex items-center gap-4 flex-shrink-0 text-right">
                          <span className="text-muted-foreground">
                            × {item.qty}
                          </span>
                          <span className="font-medium min-w-[70px] text-right">
                            {formatPrice(item.unitPrice * item.qty)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Separator className="mt-4 mb-3" />
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">
                      {order.customerName} · {order.customerEmail}
                    </span>
                    <span className="font-bold">
                      Total: {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
