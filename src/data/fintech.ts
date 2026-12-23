export interface TransactionRecord extends Record<string, unknown> {
  id: string;
  date: string;
  counterparty: string;
  category: string;
  method: string;
  amount: number;
  type: "inflow" | "outflow";
  status: "settled" | "pending" | "flagged";
}

export const cashflowSeries = [
  { month: "Jul", inflow: 84200, outflow: 41200 },
  { month: "Aug", inflow: 91500, outflow: 44800 },
  { month: "Sep", inflow: 98400, outflow: 46100 },
  { month: "Oct", inflow: 112000, outflow: 52300 },
  { month: "Nov", inflow: 124500, outflow: 54900 },
  { month: "Dec", inflow: 142800, outflow: 58400 },
];

export const virtualCards = [
  {
    id: "card_ops",
    label: "Cloud & GPU Ops",
    last4: "4829",
    balance: "$18,450",
    limit: "$25,000",
    network: "VISA",
    accent: "from-indigo-500/25 via-indigo-500/5 to-transparent",
  },
  {
    id: "card_mkt",
    label: "Growth & Ads",
    last4: "9104",
    balance: "$6,210",
    limit: "$15,000",
    network: "MC",
    accent: "from-emerald-500/25 via-emerald-500/5 to-transparent",
  },
];

export const transactionsData: TransactionRecord[] = [
  {
    id: "TXN-88412",
    date: "Dec 23, 2026",
    counterparty: "Stripe Payout #491",
    category: "Subscription Revenue",
    method: "ACH Wire",
    amount: 24850,
    type: "inflow",
    status: "settled",
  },
  {
    id: "TXN-88411",
    date: "Dec 22, 2026",
    counterparty: "AWS Cloud Services",
    category: "Infrastructure",
    method: "Corporate ••4829",
    amount: 4920,
    type: "outflow",
    status: "settled",
  },
  {
    id: "TXN-88410",
    date: "Dec 22, 2026",
    counterparty: "Acme Enterprise Annual",
    category: "Enterprise Contract",
    method: "SEPA Wire",
    amount: 48000,
    type: "inflow",
    status: "pending",
  },
  {
    id: "TXN-88409",
    date: "Dec 21, 2026",
    counterparty: "Anthropic API Billing",
    category: "AI Compute",
    method: "Corporate ••4829",
    amount: 3180,
    type: "outflow",
    status: "settled",
  },
  {
    id: "TXN-88408",
    date: "Dec 20, 2026",
    counterparty: "Unknown Merchant #992",
    category: "Software",
    method: "Corporate ••9104",
    amount: 1450,
    type: "outflow",
    status: "flagged",
  },
  {
    id: "TXN-88407",
    date: "Dec 19, 2026",
    counterparty: "Lemon Squeezy Batch",
    category: "Marketplace Sales",
    method: "ACH Wire",
    amount: 12490,
    type: "inflow",
    status: "settled",
  },
];
