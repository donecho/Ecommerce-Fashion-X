import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";

/* =========================
   TYPES
========================= */

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface CustomerInfo {
  name: string;
  email: string;
  address: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: "Processing" | "Shipped" | "Delivered";
  customer: CustomerInfo;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (
    items: OrderItem[],
    customer: CustomerInfo,
    total: number
  ) => void;
  clearOrders: () => void;
}

const OrderContext = createContext<OrderContextType | null>(null);

/* =========================
   PROVIDER
========================= */

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const updateStatus = (
    id: string,
    status: Order["status"]
  ) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  const addOrder = (
    items: OrderItem[],
    customer: CustomerInfo,
    total: number
  ) => {
    const newOrder: Order = {
      id: Date.now().toString(),
      items,
      total,
      date: new Date().toLocaleString(),
      status: "Processing",
      customer,
    };

    setOrders(prev => [newOrder, ...prev]);

    // Auto status simulation
    setTimeout(() => updateStatus(newOrder.id, "Shipped"), 4000);
    setTimeout(() => updateStatus(newOrder.id, "Delivered"), 8000);
  };

  const clearOrders = () => {
    setOrders([]);
    localStorage.removeItem("orders");
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder, clearOrders }}>
      {children}
    </OrderContext.Provider>
  );
}

/* =========================
   CUSTOM HOOK
========================= */

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used inside OrderProvider");
  }
  return context;
};
