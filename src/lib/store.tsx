"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { ReactNode } from "react";
import { products } from "./mock-data";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "progress"
  | "proof"
  | "done";

export const bookingFlow: BookingStatus[] = [
  "pending",
  "confirmed",
  "progress",
  "proof",
  "done",
];

export const bookingStatusText: Record<BookingStatus, string> = {
  pending: "รอยืนยัน",
  confirmed: "ยืนยันแล้ว",
  progress: "กำลังดำเนินการ",
  proof: "ส่งหลักฐานแล้ว",
  done: "เสร็จสิ้น",
};

export type Booking = {
  id: string;
  providerId: string;
  providerName: string;
  serviceId: string;
  serviceName: string;
  mode: "in-person" | "online";
  date: string;
  time: string;
  area?: string;
  venue?: string;
  channel?: string;
  contact?: string;
  note?: string;
  price: number;
  urgent: boolean;
  status: BookingStatus;
  proofs: { name: string; at: string }[];
  review?: { rating: number; text: string };
  createdAt: string;
};

export type OrderStatus = "paid" | "packing" | "shipped" | "delivered";

export const orderFlow: OrderStatus[] = [
  "paid",
  "packing",
  "shipped",
  "delivered",
];

export const orderStatusText: Record<OrderStatus, string> = {
  paid: "ชำระเงินแล้ว",
  packing: "กำลังเตรียมสินค้า",
  shipped: "อยู่ระหว่างจัดส่ง",
  delivered: "จัดส่งสำเร็จ",
};

export type OrderLine = {
  productId: string;
  name: string;
  price: number;
  qty: number;
};

export type Order = {
  id: string;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  name: string;
  phone: string;
  address: string;
  note?: string;
  payment: string;
  shippingMethod: string;
  status: OrderStatus;
  tracking: string;
  review?: { rating: number; text: string };
  createdAt: string;
};

export type RoleKind =
  | "reading-in-person"
  | "reading-online"
  | "vow"
  | "ceremony"
  | "shop";

export const roleLabels: Record<RoleKind, string> = {
  "reading-in-person": "ดูดวงตัวต่อตัว",
  "reading-online": "ดูดวงออนไลน์ Line / TikTok",
  vow: "ฝากขอพรและแก้บน",
  ceremony: "จัดพิธีกรรมและงานมงคล",
  shop: "ร้านค้าของมงคล",
};

export type Application = {
  id: string;
  name: string;
  roles: RoleKind[];
  phone: string;
  email: string;
  area: string;
  detail: string;
  fileName?: string;
  status: "pending" | "approved" | "rejected";
  reason?: string;
  submitted: string;
};

export type Dispute = {
  id: string;
  orderId: string;
  reason: string;
  status: "open" | "resolved";
  openedBy: string;
};

type State = {
  cart: { productId: string; qty: number }[];
  bookings: Booking[];
  orders: Order[];
  applications: Application[];
  disputes: Dispute[];
  stock: Record<string, number>;
};

const seed: State = {
  cart: [],
  bookings: [
    {
      id: "BK-2401",
      providerId: "chantra",
      providerName: "อ.จันทรา ฤกษ์ดี",
      serviceId: "s1",
      serviceName: "ผูกดวงรายบุคคล (ตัวต่อตัว)",
      mode: "in-person",
      date: "2026-12-08",
      time: "10:30",
      area: "กรุงเทพฯ · อารีย์",
      venue: "สตูดิโออารีย์ ซอย 4",
      note: "อยากถามเรื่องเปลี่ยนงานและแผนซื้อคอนโด",
      price: 1500,
      urgent: false,
      status: "progress",
      proofs: [],
      createdAt: "2026-12-01T04:20:00.000Z",
    },
  ],
  orders: [
    {
      id: "ORD-1180",
      lines: [
        { productId: "pr1", name: "กำไลหินโรสควอตซ์แท้", price: 890, qty: 1 },
        { productId: "pr6", name: "เทียนมงคลคู่สีทอง", price: 350, qty: 1 },
      ],
      subtotal: 1240,
      shipping: 50,
      total: 1290,
      name: "ฐิติวรินทร์ ใจดี",
      phone: "081-234-5678",
      address: "88/12 ซอยอารีย์ 4 แขวงพญาไท เขตพญาไท กรุงเทพฯ 10400",
      note: "ฝากไว้ที่ป้อม รปภ. ได้",
      payment: "พร้อมเพย์ (จำลอง)",
      shippingMethod: "ส่งธรรมดา 2-3 วัน",
      status: "shipped",
      tracking: "THA-1180-2931",
      createdAt: "2026-11-29T02:00:00.000Z",
    },
  ],
  applications: [
    {
      id: "APP-301",
      name: "อ.วายุ ธารทิพย์",
      roles: ["reading-online"],
      phone: "086-441-2211",
      email: "wayu@example.com",
      area: "ขอนแก่น",
      detail:
        "ดูดวงไพ่ทาโรต์ผ่าน TikTok 6 ปี ผู้ติดตาม 4.2 หมื่นคน ต้องการเปิดรับคิวออนไลน์ผ่านแพลตฟอร์ม",
      fileName: "id-card-wayu.jpg",
      status: "pending",
      submitted: "2 ชม. ที่แล้ว",
    },
  ],
  disputes: [
    {
      id: "DSP-104",
      orderId: "ORD-1180",
      reason: "แจ้งว่าหินมีรอยแตกตอนได้รับ ต้องการเปลี่ยนชิ้นใหม่",
      status: "open",
      openedBy: "ลูกค้า",
    },
  ],
  stock: {},
};

const KEY = "mongkol.mock.v1";

type StoreContextValue = State & {
  cartCount: number;
  cartTotal: number;
  addToCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  removeLine: (productId: string) => void;
  clearCart: () => void;
  createBooking: (
    input: Omit<Booking, "id" | "status" | "proofs" | "createdAt">,
  ) => Booking;
  advanceBooking: (id: string) => void;
  addProof: (id: string, fileName: string) => void;
  reviewBooking: (id: string, rating: number, text: string) => void;
  placeOrder: (input: {
    name: string;
    phone: string;
    address: string;
    note?: string;
    payment: string;
    shippingMethod: string;
    shipping: number;
  }) => Order | null;
  advanceOrder: (id: string) => void;
  reviewOrder: (id: string, rating: number, text: string) => void;
  submitApplication: (input: {
    name: string;
    roles: RoleKind[];
    phone: string;
    email: string;
    area: string;
    detail: string;
    fileName?: string;
  }) => Application;
  decideApplication: (
    id: string,
    status: "approved" | "rejected",
    reason?: string,
  ) => void;
  setStock: (productId: string, value: number) => void;
  resolveDispute: (id: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function uid(prefix: string) {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(seed);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<State>;
        setState((current) => ({ ...current, ...parsed }));
      }
    } catch {
      // Mock state only: ignore storage failures.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // Mock state only: ignore storage failures.
    }
  }, [state, ready]);

  const addToCart = useCallback((productId: string) => {
    setState((current) => {
      const line = current.cart.find((item) => item.productId === productId);
      const cart = line
        ? current.cart.map((item) =>
            item.productId === productId
              ? { ...item, qty: item.qty + 1 }
              : item,
          )
        : [...current.cart, { productId, qty: 1 }];
      return { ...current, cart };
    });
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    setState((current) => ({
      ...current,
      cart: current.cart
        .map((item) =>
          item.productId === productId ? { ...item, qty } : item,
        )
        .filter((item) => item.qty > 0),
    }));
  }, []);

  const removeLine = useCallback((productId: string) => {
    setState((current) => ({
      ...current,
      cart: current.cart.filter((item) => item.productId !== productId),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((current) => ({ ...current, cart: [] }));
  }, []);

  const createBooking = useCallback(
    (input: Omit<Booking, "id" | "status" | "proofs" | "createdAt">) => {
      const booking: Booking = {
        ...input,
        id: uid("BK"),
        status: "pending",
        proofs: [],
        createdAt: new Date().toISOString(),
      };
      setState((current) => ({
        ...current,
        bookings: [booking, ...current.bookings],
      }));
      return booking;
    },
    [],
  );

  const advanceBooking = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      bookings: current.bookings.map((booking) => {
        if (booking.id !== id) return booking;
        const index = bookingFlow.indexOf(booking.status);
        const next = bookingFlow[Math.min(index + 1, bookingFlow.length - 1)];
        return { ...booking, status: next };
      }),
    }));
  }, []);

  const addProof = useCallback((id: string, fileName: string) => {
    setState((current) => ({
      ...current,
      bookings: current.bookings.map((booking) =>
        booking.id === id
          ? {
              ...booking,
              status: booking.status === "done" ? "done" : "proof",
              proofs: [
                { name: fileName, at: new Date().toLocaleString("th-TH") },
                ...booking.proofs,
              ],
            }
          : booking,
      ),
    }));
  }, []);

  const reviewBooking = useCallback((id: string, rating: number, text: string) => {
    setState((current) => ({
      ...current,
      bookings: current.bookings.map((booking) =>
        booking.id === id ? { ...booking, review: { rating, text } } : booking,
      ),
    }));
  }, []);

  const placeOrder = useCallback(
    (input: {
      name: string;
      phone: string;
      address: string;
      note?: string;
      payment: string;
      shippingMethod: string;
      shipping: number;
    }) => {
      if (state.cart.length === 0) return null;
      const lines: OrderLine[] = state.cart.map((item) => {
        const product = products.find((entry) => entry.id === item.productId);
        return {
          productId: item.productId,
          name: product?.name ?? item.productId,
          price: product?.price ?? 0,
          qty: item.qty,
        };
      });
      const subtotal = lines.reduce(
        (total, line) => total + line.price * line.qty,
        0,
      );
      const order: Order = {
        ...input,
        id: uid("ORD"),
        lines,
        subtotal,
        total: subtotal + input.shipping,
        status: "paid",
        tracking: `THA-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(100 + Math.random() * 900)}`,
        createdAt: new Date().toISOString(),
      };
      setState((current) => ({
        ...current,
        orders: [order, ...current.orders],
        cart: [],
      }));
      return order;
    },
    [state.cart],
  );

  const advanceOrder = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      orders: current.orders.map((order) => {
        if (order.id !== id) return order;
        const index = orderFlow.indexOf(order.status);
        const next = orderFlow[Math.min(index + 1, orderFlow.length - 1)];
        return { ...order, status: next };
      }),
    }));
  }, []);

  const reviewOrder = useCallback((id: string, rating: number, text: string) => {
    setState((current) => ({
      ...current,
      orders: current.orders.map((order) =>
        order.id === id ? { ...order, review: { rating, text } } : order,
      ),
    }));
  }, []);

  const submitApplication = useCallback(
    (input: {
      name: string;
      roles: RoleKind[];
      phone: string;
      email: string;
      area: string;
      detail: string;
      fileName?: string;
    }) => {
      const application: Application = {
        ...input,
        id: uid("APP"),
        status: "pending",
        submitted: "เมื่อสักครู่",
      };
      setState((current) => ({
        ...current,
        applications: [application, ...current.applications],
      }));
      return application;
    },
    [],
  );

  const decideApplication = useCallback(
    (id: string, status: "approved" | "rejected", reason?: string) => {
      setState((current) => ({
        ...current,
        applications: current.applications.map((application) =>
          application.id === id
            ? { ...application, status, reason }
            : application,
        ),
      }));
    },
    [],
  );

  const setStock = useCallback((productId: string, value: number) => {
    setState((current) => ({
      ...current,
      stock: { ...current.stock, [productId]: Math.max(0, value) },
    }));
  }, []);

  const resolveDispute = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      disputes: current.disputes.map((dispute) =>
        dispute.id === id ? { ...dispute, status: "resolved" } : dispute,
      ),
    }));
  }, []);

  const { cartCount, cartTotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const line of state.cart) {
      const product = products.find((entry) => entry.id === line.productId);
      count += line.qty;
      total += (product?.price ?? 0) * line.qty;
    }
    return { cartCount: count, cartTotal: total };
  }, [state.cart]);

  const value: StoreContextValue = {
    ...state,
    cartCount,
    cartTotal,
    addToCart,
    setQty,
    removeLine,
    clearCart,
    createBooking,
    advanceBooking,
    addProof,
    reviewBooking,
    placeOrder,
    advanceOrder,
    reviewOrder,
    submitApplication,
    decideApplication,
    setStock,
    resolveDispute,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return context;
}
