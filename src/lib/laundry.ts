export type ClothingCategory =
  | "Shirt"
  | "Dress"
  | "Jeans"
  | "Suit"
  | "Blanket"
  | "Delicates"
  | "Towels"
  | "Mixed Load";

export type OrderStage = "Received" | "Washing" | "Drying" | "Ready" | "Delivered";

export type ServiceSpeed = "Standard" | "Express" | "Rush";

export type ServiceAddOn = "Stain Removal" | "Scent Boost" | "Folding" | "Premium Detergent";

export type Customer = {
  id: number;
  name: string;
  loyaltyTier: "Silver" | "Gold" | "Platinum";
  orders: number;
  lastVisit: string;
};

export type OrderPreview = {
  item: string;
  category: ClothingCategory;
  suggestedPrice: number;
  confidence: number;
  tags: string[];
  deliveryHours: number;
  upsell: string[];
};

export const mockCustomers: Customer[] = [
  { id: 1, name: "Maya Chen", loyaltyTier: "Platinum", orders: 38, lastVisit: "2h ago" },
  { id: 2, name: "Jordan Lee", loyaltyTier: "Gold", orders: 19, lastVisit: "Yesterday" },
  { id: 3, name: "Priya Patel", loyaltyTier: "Silver", orders: 7, lastVisit: "3 days ago" },
  { id: 4, name: "Noah Carter", loyaltyTier: "Gold", orders: 24, lastVisit: "Today" },
];

export const orderStages: OrderStage[] = ["Received", "Washing", "Drying", "Ready", "Delivered"];

export const popularServices = [
  { name: "Wash + Fold", share: 44 },
  { name: "Express", share: 26 },
  { name: "Stain Removal", share: 18 },
  { name: "Dry Cleaning", share: 12 },
];

export const hourlyRevenue = [
  { hour: "8 AM", value: 140 },
  { hour: "10 AM", value: 210 },
  { hour: "12 PM", value: 180 },
  { hour: "2 PM", value: 280 },
  { hour: "4 PM", value: 260 },
  { hour: "6 PM", value: 320 },
  { hour: "8 PM", value: 220 },
];

const pricingTable: Record<ClothingCategory, number> = {
  Shirt: 7,
  Dress: 14,
  Jeans: 10,
  Suit: 24,
  Blanket: 18,
  Delicates: 16,
  Towels: 8,
  "Mixed Load": 12,
};

const deliveryBySpeed: Record<ServiceSpeed, number> = {
  Standard: 36,
  Express: 20,
  Rush: 8,
};

export function recognizeClothing(item: string): ClothingCategory {
  const normalized = item.toLowerCase();

  if (normalized.includes("dress") || normalized.includes("gown")) return "Dress";
  if (normalized.includes("suit") || normalized.includes("blazer")) return "Suit";
  if (normalized.includes("blanket") || normalized.includes("duvet")) return "Blanket";
  if (normalized.includes("towel")) return "Towels";
  if (normalized.includes("silk") || normalized.includes("lingerie")) return "Delicates";
  if (normalized.includes("jean") || normalized.includes("denim")) return "Jeans";
  if (normalized.includes("shirt") || normalized.includes("tee")) return "Shirt";

  return "Mixed Load";
}

export function generateOrderPreview({
  item,
  speed,
  addOns,
  quantity,
}: {
  item: string;
  speed: ServiceSpeed;
  addOns: ServiceAddOn[];
  quantity: number;
}): OrderPreview {
  const category = recognizeClothing(item);
  const speedMultiplier = speed === "Standard" ? 1 : speed === "Express" ? 1.35 : 1.75;
  const addOnCost = addOns.reduce((sum, addOn) => sum + (addOn === "Stain Removal" ? 5 : addOn === "Scent Boost" ? 3 : addOn === "Folding" ? 4 : 2), 0);
  const price = Math.round((pricingTable[category] * quantity * speedMultiplier + addOnCost) * 100) / 100;
  const deliveryHours = Math.max(6, Math.round(deliveryBySpeed[speed] * (category === "Blanket" ? 1.25 : category === "Delicates" ? 1.15 : 1)));
  const confidence = Math.min(98, 70 + (category === "Mixed Load" ? 6 : 18) + (speed === "Rush" ? 5 : 0));

  const tags = [
    category === "Delicates" ? "delicate" : category === "Blanket" ? "heavy" : "standard",
    speed === "Rush" ? "priority" : speed === "Express" ? "fast-track" : "scheduled",
    quantity >= 4 ? "bulk" : "single-batch",
  ];

  const upsell = [
    category === "Delicates" ? "Fabric care seal" : "Stain shield",
    speed === "Standard" ? "Express pickup" : "Eco detergent upgrade",
    quantity > 3 ? "Bundle folding add-on" : "Premium scent finish",
  ];

  return { item, category, suggestedPrice: price, confidence, tags, deliveryHours, upsell };
}

export function getTimelineState(stage: OrderStage) {
  return orderStages.map((label) => ({ label, active: orderStages.indexOf(stage) >= orderStages.indexOf(label) }));
}

export function generateInsights(metrics: { revenue: number; orders: number; peakHour: string; expressShare: number }) {
  return [
    `Peak hours detected around ${metrics.peakHour}. Add one extra attendant between 2 PM and 6 PM.`,
    `Express orders are ${metrics.expressShare}% of volume. Suggest upgrading standard customers during check-in.`,
    `Revenue is trending at $${metrics.revenue.toLocaleString()} with ${metrics.orders} orders closed today.`,
  ];
}

export function respondToStaffChat(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("price") || normalized.includes("quote")) {
    return "AI assistant: Use the suggested quote as the base price, then add stain removal for heavily soiled items or express handling for same-day pickup.";
  }

  if (normalized.includes("peak") || normalized.includes("busy")) {
    return "AI assistant: I detected your busiest window around late afternoon. Consider auto-promoting express pickup during the lunch lull.";
  }

  if (normalized.includes("customer") || normalized.includes("repeat")) {
    return "AI assistant: Repeat customers with Platinum status should get one-tap re-order and loyalty-based upsell nudges.";
  }

  return "AI assistant: I can help with pricing, delivery timing, order status, or upsell recommendations. Try asking about quote optimization.";
}