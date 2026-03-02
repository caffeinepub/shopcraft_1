import { type ReactNode, createContext, useContext, useState } from "react";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number; // in cents
  category: "Electronics" | "Clothing" | "Home";
  imageUrl: string;
  stock: number;
}

export interface OrderItem {
  productId: number;
  productName: string;
  qty: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: "Processing" | "Shipped" | "Delivered";
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Premium noise-cancelling headphones with 30hr battery life",
    price: 9999,
    category: "Electronics",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    stock: 50,
  },
  {
    id: 2,
    name: "Smart Watch",
    description:
      "Track your fitness, notifications and more with this sleek smartwatch",
    price: 24999,
    category: "Electronics",
    imageUrl:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    stock: 30,
  },
  {
    id: 3,
    name: "Laptop Stand",
    description: "Ergonomic aluminium laptop stand, adjustable height",
    price: 4999,
    category: "Electronics",
    imageUrl:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop",
    stock: 100,
  },
  {
    id: 4,
    name: "Classic T-Shirt",
    description: "100% organic cotton, available in multiple colors",
    price: 2999,
    category: "Clothing",
    imageUrl:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    stock: 200,
  },
  {
    id: 5,
    name: "Running Sneakers",
    description: "Lightweight performance sneakers for everyday running",
    price: 8999,
    category: "Clothing",
    imageUrl:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    stock: 75,
  },
  {
    id: 6,
    name: "Denim Jacket",
    description: "Classic blue denim jacket, timeless style",
    price: 6999,
    category: "Clothing",
    imageUrl:
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&h=400&fit=crop",
    stock: 40,
  },
  {
    id: 7,
    name: "Ceramic Mug Set",
    description: "Set of 4 handcrafted ceramic mugs, microwave safe",
    price: 3499,
    category: "Home",
    imageUrl:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop",
    stock: 60,
  },
  {
    id: 8,
    name: "Scented Candle",
    description: "Soy wax candle with lavender & vanilla scent, 50hr burn time",
    price: 1999,
    category: "Home",
    imageUrl:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    stock: 120,
  },
];

interface ShopContextType {
  products: Product[];
  orders: Order[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: number, updates: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
}

const ShopContext = createContext<ShopContextType | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>([]);

  const addProduct = (product: Omit<Product, "id">) => {
    const id = Math.max(0, ...products.map((p) => p.id)) + 1;
    setProducts((prev) => [...prev, { ...product, id }]);
  };

  const updateProduct = (id: number, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const addOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        orders,
        addProduct,
        updateProduct,
        deleteProduct,
        addOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
