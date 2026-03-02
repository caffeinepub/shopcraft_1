import ProductCard from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { useShop } from "@/contexts/ShopContext";
import type { Product } from "@/contexts/ShopContext";
import { PackageSearch, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

type Category = "All" | Product["category"];

const CATEGORIES: Category[] = ["All", "Electronics", "Clothing", "Home"];

export default function ProductsPage() {
  const { products } = useShop();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat =
        activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, search, activeCategory]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page header */}
      <div className="mb-8">
        <p className="text-sm font-medium text-amber-shop-dark uppercase tracking-widest mb-1">
          Collection
        </p>
        <h1 className="font-display text-4xl font-bold text-foreground">
          All Products
        </h1>
        <p className="text-muted-foreground mt-2">
          {products.length} products available
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="pl-9 bg-card border-border h-10"
          />
        </div>

        {/* Category filters */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground mr-1" />
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-foreground text-primary-foreground shadow-xs"
                  : "bg-card text-muted-foreground hover:text-foreground hover:bg-secondary border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {(search || activeCategory !== "All") && (
        <p className="text-sm text-muted-foreground mb-6">
          Showing{" "}
          <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          result{filtered.length !== 1 ? "s" : ""}
          {search && (
            <>
              {" "}
              for{" "}
              <span className="font-medium text-foreground">
                &ldquo;{search}&rdquo;
              </span>
            </>
          )}
        </p>
      )}

      {/* Products grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
            <PackageSearch className="w-8 h-8 text-muted-foreground" />
          </div>
          <div className="text-center">
            <p className="font-display text-xl font-semibold text-foreground">
              No products found
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Try adjusting your search or filter to find what you&apos;re
              looking for.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
            className="text-sm font-medium text-amber-shop-dark hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
