export type DealStage = "lead" | "qualified" | "proposal" | "negotiation" | "won";

export interface DealCard {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: DealStage;
  priority: "high" | "medium" | "low";
  owner: string;
  dueDate: string;
}

export const KANBAN_COLUMNS: { id: DealStage; title: string; color: string }[] = [
  { id: "lead", title: "Inbound Lead", color: "#71717a" },
  { id: "qualified", title: "Qualified", color: "#6366f1" },
  { id: "proposal", title: "Proposal Sent", color: "#8b5cf6" },
  { id: "negotiation", title: "Negotiation", color: "#f59e0b" },
  { id: "won", title: "Closed Won", color: "#10b981" },
];

export const initialDeals: DealCard[] = [
  {
    id: "deal-1",
    title: "Enterprise AI Gateway",
    company: "LinearLabs Inc.",
    value: 48000,
    stage: "negotiation",
    priority: "high",
    owner: "EV",
    dueDate: "Dec 28",
  },
  {
    id: "deal-2",
    title: "Multi-Region Workspace",
    company: "Vanguard Pay",
    value: 32500,
    stage: "proposal",
    priority: "high",
    owner: "MK",
    dueDate: "Dec 30",
  },
  {
    id: "deal-3",
    title: "Design System License",
    company: "Nordic Studio",
    value: 14000,
    stage: "qualified",
    priority: "medium",
    owner: "EV",
    dueDate: "Jan 04",
  },
  {
    id: "deal-4",
    title: "Annual SaaS Seat Pack",
    company: "Karya Digital",
    value: 9600,
    stage: "lead",
    priority: "low",
    owner: "NP",
    dueDate: "Jan 08",
  },
  {
    id: "deal-5",
    title: "Custom SSO & Audit Log",
    company: "Mercury FinTech",
    value: 64000,
    stage: "won",
    priority: "high",
    owner: "EV",
    dueDate: "Dec 21",
  },
  {
    id: "deal-6",
    title: "Analytics SDK Rollout",
    company: "Orbit Commerce",
    value: 21000,
    stage: "qualified",
    priority: "medium",
    owner: "MK",
    dueDate: "Jan 06",
  },
];
