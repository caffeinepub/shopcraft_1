import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import type { Product } from "@/contexts/ShopContext";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

function formatPrice(cents: number) {
  return `NRS ${Math.round(cents / 100).toLocaleString("en-NP")}`;
}

const categoryColors: Record<Product["category"], string> = {
  Electronics: "bg-blue-50 text-blue-700 border-blue-200",
  Clothing: "bg-rose-50 text-rose-700 border-rose-200",
  Home: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    toast.success(`${product.name} added to cart!`, {
      description: formatPrice(product.price),
    });
  };

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.imageUrl}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full border ${categoryColors[product.category]}`}
          >
            {product.category}
          </span>
        </div>
        {product.stock <= 10 && (
          <div className="absolute top-3 right-3">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
              Only {product.stock} left
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="font-display font-semibold text-foreground text-sm leading-snug line-clamp-2 group-hover:text-shop-amber-dark transition-colors">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 flex-1 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="font-display text-lg font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="bg-foreground hover:bg-shop-amber hover:text-foreground text-primary-foreground text-xs h-8 px-3 rounded-lg transition-colors duration-200 gap-1.5"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
