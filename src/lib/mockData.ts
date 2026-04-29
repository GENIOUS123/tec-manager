// Mock data for the Distributor Manager application.
// Replace these with real ERPNext API calls when integrating the backend.

export type Role = "admin" | "staff";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  batch: string;
  expiry: string;
  tax: number;
  price: number;
  active: boolean;
}

export interface StockEntry {
  productId: string;
  productName: string;
  warehouse: string;
  qty: number;
  batch: string;
  expiry: string;
}

export interface Warehouse {
  id: string;
  name: string;
  location: string;
}

export interface Order {
  id: string;
  pharmacy: string;
  date: string;
  status: "pending" | "accepted" | "rejected" | "dispatched";
  items: OrderItem[];
  total: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  qty: number;
  price: number;
}

export interface SalesOrder {
  id: string;
  orderId: string;
  date: string;
  total: number;
  invoiceGenerated: boolean;
}

export interface Dispatch {
  id: string;
  orderId: string;
  pharmacy: string;
  date: string;
  status: "packing" | "packed" | "dispatched";
  items: OrderItem[];
}

export interface Report {
  label: string;
  value: string | number;
}

// ── Products ─────────────────────────────────────────────────────────────────
export const products: Product[] = [
  {
    id: "P001",
    name: "Paracetamol 500mg",
    sku: "PAR-500",
    category: "Analgesic",
    batch: "B2024-01",
    expiry: "2026-01-31",
    tax: 5,
    price: 12.5,
    active: true,
  },
  {
    id: "P002",
    name: "Amoxicillin 250mg",
    sku: "AMX-250",
    category: "Antibiotic",
    batch: "B2024-02",
    expiry: "2025-12-31",
    tax: 5,
    price: 35.0,
    active: true,
  },
  {
    id: "P003",
    name: "Metformin 500mg",
    sku: "MET-500",
    category: "Antidiabetic",
    batch: "B2024-03",
    expiry: "2027-06-30",
    tax: 0,
    price: 8.75,
    active: true,
  },
  {
    id: "P004",
    name: "Atorvastatin 10mg",
    sku: "ATO-010",
    category: "Statin",
    batch: "B2024-04",
    expiry: "2026-09-30",
    tax: 5,
    price: 22.0,
    active: false,
  },
];

// ── Inventory ─────────────────────────────────────────────────────────────────
export const stockEntries: StockEntry[] = [
  { productId: "P001", productName: "Paracetamol 500mg", warehouse: "Main Warehouse", qty: 5000, batch: "B2024-01", expiry: "2026-01-31" },
  { productId: "P002", productName: "Amoxicillin 250mg", warehouse: "Main Warehouse", qty: 1200, batch: "B2024-02", expiry: "2025-12-31" },
  { productId: "P003", productName: "Metformin 500mg", warehouse: "Branch A", qty: 3400, batch: "B2024-03", expiry: "2027-06-30" },
  { productId: "P004", productName: "Atorvastatin 10mg", warehouse: "Branch A", qty: 800, batch: "B2024-04", expiry: "2026-09-30" },
];

export const warehouses: Warehouse[] = [
  { id: "W001", name: "Main Warehouse", location: "Lagos, Nigeria" },
  { id: "W002", name: "Branch A", location: "Abuja, Nigeria" },
  { id: "W003", name: "Branch B", location: "Port Harcourt, Nigeria" },
];

// ── Orders ─────────────────────────────────────────────────────────────────────
export const orders: Order[] = [
  {
    id: "ORD-001",
    pharmacy: "Medcare Pharmacy",
    date: "2026-04-28",
    status: "pending",
    items: [
      { productId: "P001", productName: "Paracetamol 500mg", qty: 200, price: 12.5 },
      { productId: "P002", productName: "Amoxicillin 250mg", qty: 50, price: 35.0 },
    ],
    total: 4250,
  },
  {
    id: "ORD-002",
    pharmacy: "HealthPlus Store",
    date: "2026-04-27",
    status: "accepted",
    items: [
      { productId: "P003", productName: "Metformin 500mg", qty: 100, price: 8.75 },
    ],
    total: 875,
  },
  {
    id: "ORD-003",
    pharmacy: "City Chemist",
    date: "2026-04-26",
    status: "dispatched",
    items: [
      { productId: "P001", productName: "Paracetamol 500mg", qty: 500, price: 12.5 },
    ],
    total: 6250,
  },
];

// ── Sales ─────────────────────────────────────────────────────────────────────
export const salesOrders: SalesOrder[] = [
  { id: "SO-001", orderId: "ORD-002", date: "2026-04-27", total: 875, invoiceGenerated: true },
  { id: "SO-002", orderId: "ORD-003", date: "2026-04-26", total: 6250, invoiceGenerated: true },
];

// ── Dispatch ─────────────────────────────────────────────────────────────────
export const dispatches: Dispatch[] = [
  {
    id: "DIS-001",
    orderId: "ORD-002",
    pharmacy: "HealthPlus Store",
    date: "2026-04-27",
    status: "packing",
    items: [{ productId: "P003", productName: "Metformin 500mg", qty: 100, price: 8.75 }],
  },
  {
    id: "DIS-002",
    orderId: "ORD-003",
    pharmacy: "City Chemist",
    date: "2026-04-26",
    status: "dispatched",
    items: [{ productId: "P001", productName: "Paracetamol 500mg", qty: 500, price: 12.5 }],
  },
];

// ── Users ─────────────────────────────────────────────────────────────────────
export const users: User[] = [
  { id: "U001", name: "Admin User", email: "admin@tecmanager.com", role: "admin", active: true, createdAt: "2026-01-01" },
  { id: "U002", name: "Jane Staff", email: "jane@tecmanager.com", role: "staff", active: true, createdAt: "2026-02-15" },
  { id: "U003", name: "Mark Ops", email: "mark@tecmanager.com", role: "staff", active: false, createdAt: "2026-03-10" },
];

// ── Dashboard summary ─────────────────────────────────────────────────────────
export function getDashboardStats() {
  const totalStockValue = stockEntries.reduce(
    (acc, s) => acc + s.qty * (products.find((p) => p.id === s.productId)?.price ?? 0),
    0
  );
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const dispatchQueue = dispatches.filter((d) => d.status !== "dispatched").length;
  const totalSales = salesOrders.reduce((acc, s) => acc + s.total, 0);

  return { totalStockValue, pendingOrders, dispatchQueue, totalSales };
}
