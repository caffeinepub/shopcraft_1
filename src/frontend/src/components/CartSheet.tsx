import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import { useShop } from "@/contexts/ShopContext";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

function formatPrice(cents: number) {
  return `NRS ${Math.round(cents / 100).toLocaleString("en-NP")}`;
}

interface CartSheetProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartSheet({
  open,
  onClose,
  onCheckout,
}: CartSheetProps) {
  const { cartItems, removeFromCart, updateQty, cartTotal } = useCart();
  const { products } = useShop();

  const enrichedItems = cartItems.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.productId),
  }));

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent className="flex flex-col w-full sm:max-w-md p-0">
        <SheetHeader className="px-6 py-5 border-b border-border">
          <SheetTitle className="font-display text-xl flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Shopping Cart
            {cartItems.length > 0 && (
              <span className="ml-auto text-sm font-body font-normal text-muted-foreground">
                {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {enrichedItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 py-12">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="font-display text-lg font-semibold text-foreground">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add items to your cart to continue shopping
              </p>
            </div>
            <Button variant="outline" onClick={onClose} className="mt-2">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 min-h-0">
              <div className="px-6 py-4 space-y-4">
                {enrichedItems.map(({ productId, qty, product }) => {
                  if (!product) return null;
                  return (
                    <div key={productId} className="flex gap-4 group">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground line-clamp-2 leading-snug">
                          {product.name}
                        </p>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {formatPrice(product.price)} each
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => updateQty(productId, qty - 1)}
                              className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(productId, qty + 1)}
                              className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm">
                              {formatPrice(product.price * qty)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(productId)}
                              className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            <div className="border-t border-border px-6 py-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground font-body">
                  Subtotal
                </span>
                <span className="font-display text-xl font-bold">
                  {formatPrice(cartTotal)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Shipping and taxes calculated at checkout
              </p>
              <Separator />
              <Button
                onClick={onCheckout}
                className="w-full bg-foreground hover:bg-shop-amber hover:text-foreground text-primary-foreground font-medium h-12 rounded-lg transition-colors duration-200"
              >
                Checkout
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
