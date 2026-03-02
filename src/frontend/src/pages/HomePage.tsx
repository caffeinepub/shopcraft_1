import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useShop } from "@/contexts/ShopContext";
import { ArrowRight, RefreshCw, Shield, Sparkles, Truck } from "lucide-react";

type Page =
  | "home"
  | "products"
  | "checkout"
  | "confirmation"
  | "orders"
  | "admin";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    desc: "On all orders over NRS 5,000",
  },
  {
    icon: Shield,
    title: "Secure Payments",
    desc: "100% secure & encrypted",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    desc: "30-day hassle-free returns",
  },
  {
    icon: Sparkles,
    title: "Top Quality",
    desc: "Curated premium products",
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const { products } = useShop();
  const featured = products.slice(0, 4);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-foreground text-primary-foreground">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 50%, oklch(0.75 0.16 70) 0%, transparent 60%), radial-gradient(circle at 75% 50%, oklch(0.75 0.16 70) 0%, transparent 60%)",
            }}
          />
        </div>
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-3.5 h-3.5 text-amber-shop" />
              <span>New arrivals just dropped</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6">
              Shop the Best, <span className="text-amber-shop">Feel</span> the
              Best.
            </h1>
            <p className="text-lg sm:text-xl text-white/70 font-body font-light max-w-xl mb-10 leading-relaxed">
              Discover a curated collection of premium products — from
              cutting-edge electronics to timeless fashion and home essentials.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => onNavigate("products")}
                className="bg-shop-amber hover:bg-shop-amber-dark text-foreground font-semibold h-12 px-8 rounded-lg shadow-amber transition-colors duration-200 text-base"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                onClick={() => onNavigate("products")}
                className="border-white/20 text-white hover:bg-white/10 bg-transparent h-12 px-8 rounded-lg text-base"
              >
                View All Products
              </Button>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
            aria-hidden="true"
            role="presentation"
          >
            <path
              d="M0 48L60 42.7C120 37.3 240 26.7 360 24C480 21.3 600 26.7 720 29.3C840 32 960 32 1080 29.3C1200 26.7 1320 21.3 1380 18.7L1440 16V48H1380C1320 48 1200 48 1080 48C960 48 840 48 720 48C600 48 480 48 360 48C240 48 120 48 60 48H0Z"
              fill="oklch(0.98 0.005 80)"
            />
          </svg>
        </div>
      </section>

      {/* Features bar */}
      <section className="bg-background py-10 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="w-10 h-10 bg-shop-amber-light rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-amber-shop-dark" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-foreground">
                    {title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-sm font-medium text-amber-shop-dark uppercase tracking-widest mb-2">
              Featured
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Trending Now
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("products")}
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
          >
            View all
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-10 text-center sm:hidden">
          <Button
            variant="outline"
            onClick={() => onNavigate("products")}
            className="w-full sm:w-auto"
          >
            View All Products
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-shop-amber-light border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Ready to discover more?
            </h2>
            <p className="text-muted-foreground mt-1">
              Browse our full collection of 8+ premium products.
            </p>
          </div>
          <Button
            onClick={() => onNavigate("products")}
            className="bg-foreground hover:bg-shop-amber hover:text-foreground text-primary-foreground font-semibold h-12 px-8 rounded-lg transition-colors duration-200 flex-shrink-0"
          >
            Browse All Products
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-bold">
              Shop<span className="text-amber-shop">Craft</span>
            </span>
          </div>
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-shop hover:text-amber-shop-dark transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
