export interface LlmLogRecord extends Record<string, unknown> {
  id: string;
  timestamp: string;
  model: string;
  endpoint: string;
  tokensIn: number;
  tokensOut: number;
  latencyMs: number;
  costUsd: number;
  status: "success" | "rate_limited" | "error";
  promptPreview: string;
}

export const aiThroughputSeries = [
  { date: "Dec 10", gpt4o: 420, claude: 380, gemini: 290 },
  { date: "Dec 11", gpt4o: 460, claude: 410, gemini: 320 },
  { date: "Dec 12", gpt4o: 510, claude: 445, gemini: 350 },
  { date: "Dec 13", gpt4o: 490, claude: 470, gemini: 390 },
  { date: "Dec 14", gpt4o: 540, claude: 510, gemini: 420 },
  { date: "Dec 15", gpt4o: 610, claude: 530, gemini: 465 },
  { date: "Dec 16", gpt4o: 585, claude: 560, gemini: 490 },
  { date: "Dec 17", gpt4o: 640, claude: 590, gemini: 515 },
  { date: "Dec 18", gpt4o: 690, claude: 625, gemini: 550 },
  { date: "Dec 19", gpt4o: 720, claude: 650, gemini: 580 },
  { date: "Dec 20", gpt4o: 710, claude: 680, gemini: 610 },
  { date: "Dec 21", gpt4o: 760, claude: 705, gemini: 640 },
  { date: "Dec 22", gpt4o: 810, claude: 740, gemini: 675 },
  { date: "Dec 23", gpt4o: 845, claude: 775, gemini: 710 },
];

export const modelBreakdown = [
  { name: "Claude 3.5 Sonnet", share: 38, latency: "412ms", errorRate: "0.12%", color: "#6366f1" },
  { name: "GPT-4o", share: 34, latency: "485ms", errorRate: "0.18%", color: "#10b981" },
  { name: "Gemini 2.5 Pro", share: 21, latency: "340ms", errorRate: "0.08%", color: "#8b5cf6" },
  { name: "Llama 3.3 70B", share: 7, latency: "210ms", errorRate: "0.24%", color: "#f59e0b" },
];

export const llmLogs: LlmLogRecord[] = [
  {
    id: "req_01JFX9A2",
    timestamp: "17:24:12",
    model: "claude-3-5-sonnet",
    endpoint: "/v1/chat/completions",
    tokensIn: 1420,
    tokensOut: 684,
    latencyMs: 392,
    costUsd: 0.0145,
    status: "success",
    promptPreview: "Summarize quarterly ARR cohort retention metrics into JSON...",
  },
  {
    id: "req_01JFX9B8",
    timestamp: "17:23:49",
    model: "gpt-4o",
    endpoint: "/v1/chat/completions",
    tokensIn: 2810,
    tokensOut: 912,
    latencyMs: 518,
    costUsd: 0.0277,
    status: "success",
    promptPreview: "Generate SQL query for multi-tenant RBAC audit trail...",
  },
  {
    id: "req_01JFX9C4",
    timestamp: "17:22:18",
    model: "gemini-2.5-pro",
    endpoint: "/v1/generate",
    tokensIn: 4120,
    tokensOut: 1240,
    latencyMs: 334,
    costUsd: 0.0192,
    status: "success",
    promptPreview: "Extract structured invoice line items from uploaded PDF...",
  },
  {
    id: "req_01JFX9D1",
    timestamp: "17:20:05",
    model: "gpt-4o",
    endpoint: "/v1/embeddings",
    tokensIn: 8200,
    tokensOut: 0,
    latencyMs: 145,
    costUsd: 0.0082,
    status: "rate_limited",
    promptPreview: "Batch embed 128 knowledge base chunks for vector search...",
  },
  {
    id: "req_01JFX9E7",
    timestamp: "17:18:42",
    model: "claude-3-5-sonnet",
    endpoint: "/v1/chat/completions",
    tokensIn: 960,
    tokensOut: 410,
    latencyMs: 428,
    costUsd: 0.0091,
    status: "success",
    promptPreview: "Draft customer onboarding email sequence for Enterprise tier...",
  },
  {
    id: "req_01JFX9F3",
    timestamp: "17:15:11",
    model: "llama-3.3-70b",
    endpoint: "/v1/chat/completions",
    tokensIn: 640,
    tokensOut: 0,
    latencyMs: 1920,
    costUsd: 0.0,
    status: "error",
    promptPreview: "Classify support ticket intent and urgency score...",
  },
  {
    id: "req_01JFX9G9",
    timestamp: "17:12:30",
    model: "gemini-2.5-pro",
    endpoint: "/v1/generate",
    tokensIn: 1850,
    tokensOut: 740,
    latencyMs: 318,
    costUsd: 0.0114,
    status: "success",
    promptPreview: "Translate UI localization dictionary from EN to ID and AR...",
  },
];
