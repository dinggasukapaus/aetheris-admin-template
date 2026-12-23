export interface OrderRecord extends Record<string, unknown> {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: number;
  channel: string;
  date: string;
  status: "delivered" | "shipped" | "processing" | "pending";
}

export const salesSeries = [
  { day: "Mon", orders: 142, revenue: 18400 },
  { day: "Tue", orders: 168, revenue: 21900 },
  { day: "Wed", orders: 194, revenue: 25600 },
  { day: "Thu", orders: 175, revenue: 22400 },
  { day: "Fri", orders: 238, revenue: 31800 },
  { day: "Sat", orders: 265, revenue: 36200 },
  { day: "Sun", orders: 212, revenue: 28900 },
];

export const lowStockAlerts = [
  { sku: "AE-KBD-01", name: "Keychron Q1 Pro Matte", stock: 4, threshold: 15 },
  { sku: "AE-MON-09", name: "Studio 5K Reference Display", stock: 2, threshold: 10 },
  { sku: "AE-DSK-03", name: "Walnut Standing Desk Mat", stock: 7, threshold: 20 },
];

export const ordersData: OrderRecord[] = [
  {
    id: "ORD-9401",
    customer: "Marcus Chen",
    email: "marcus@studio.io",
    items: 3,
    total: 429,
    channel: "Direct Web",
    date: "Dec 23, 2026",
    status: "processing",
  },
  {
    id: "ORD-9400",
    customer: "Sophia Al-Mansoor",
    email: "sophia@oasis.ae",
    items: 1,
    total: 1299,
    channel: "Mobile App",
    date: "Dec 23, 2026",
    status: "shipped",
  },
  {
    id: "ORD-9399",
    customer: "Liam O'Connor",
    email: "liam@north.co",
    items: 2,
    total: 248,
    channel: "Direct Web",
    date: "Dec 22, 2026",
    status: "delivered",
  },
  {
    id: "ORD-9398",
    customer: "Nadia Putri",
    email: "nadia@karya.id",
    items: 4,
    total: 680,
    channel: "Marketplace",
    date: "Dec 22, 2026",
    status: "pending",
  },
  {
    id: "ORD-9397",
    customer: "Daniel Kim",
    email: "daniel@seoul.kr",
    items: 1,
    total: 189,
    channel: "Direct Web",
    date: "Dec 21, 2026",
    status: "delivered",
  },
  {
    id: "ORD-9396",
    customer: "Claire Dubois",
    email: "claire@atelier.fr",
    items: 2,
    total: 540,
    channel: "Mobile App",
    date: "Dec 20, 2026",
    status: "shipped",
  },
];
