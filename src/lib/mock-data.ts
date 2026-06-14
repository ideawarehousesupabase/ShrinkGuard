export const summaryStats = {
  totalMarginAtRisk: 12480,
  highRiskProducts: 14,
  highRiskZones: 3,
  currentRiskLevel: "Elevated",
};

export const riskByZone = [
  { zone: "Zone A", risk: 32 },
  { zone: "Zone B", risk: 78 },
  { zone: "Zone C", risk: 54 },
  { zone: "Zone D", risk: 21 },
  { zone: "Zone E", risk: 89 },
  { zone: "Zone F", risk: 46 },
];

export const riskByTime = [
  { time: "9am", risk: 18 },
  { time: "11am", risk: 32 },
  { time: "1pm", risk: 54 },
  { time: "3pm", risk: 71 },
  { time: "5pm", risk: 88 },
  { time: "7pm", risk: 62 },
  { time: "9pm", risk: 40 },
];

export const marginExposure = [
  { month: "Jan", exposure: 4200 },
  { month: "Feb", exposure: 5100 },
  { month: "Mar", exposure: 6800 },
  { month: "Apr", exposure: 7200 },
  { month: "May", exposure: 9100 },
  { month: "Jun", exposure: 12480 },
];

export const topRiskProducts = [
  { product: "Premium Leather Jacket", score: 92 },
  { product: "Luxury Perfume 100ml", score: 87 },
  { product: "Sports Running Shoes", score: 83 },
  { product: "Wireless Headphones", score: 79 },
  { product: "Designer Sunglasses", score: 76 },
];

export const recommendedActions = [
  "Move high-value products closer to checkout",
  "Increase visibility in rear zones (Zone E, Zone B)",
  "Prioritize monitoring during peak risk periods (3pm – 7pm)",
  "Reassign staff coverage to blind-spot areas",
];

export type Product = {
  name: string;
  category: string;
  level: "Low" | "Medium" | "High";
  score: number;
};

export const products: Product[] = [
  { name: "Premium Leather Jacket", category: "Apparel", level: "High", score: 92 },
  { name: "Luxury Perfume 100ml", category: "Beauty", level: "High", score: 87 },
  { name: "Sports Running Shoes", category: "Footwear", level: "High", score: 83 },
  { name: "Wireless Headphones", category: "Electronics", level: "High", score: 79 },
  { name: "Designer Sunglasses", category: "Accessories", level: "Medium", score: 68 },
  { name: "Cashmere Scarf", category: "Apparel", level: "Medium", score: 61 },
  { name: "Smart Watch", category: "Electronics", level: "Medium", score: 58 },
  { name: "Cotton T-Shirt", category: "Apparel", level: "Low", score: 22 },
  { name: "Kitchen Towels", category: "Home", level: "Low", score: 15 },
  { name: "Notebook A5", category: "Stationery", level: "Low", score: 11 },
  { name: "Vitamin Supplements", category: "Health", level: "Medium", score: 54 },
  { name: "Bluetooth Speaker", category: "Electronics", level: "High", score: 81 },
];

export const marginByZone = [
  { zone: "Zone A", margin: 1200 },
  { zone: "Zone B", margin: 3400 },
  { zone: "Zone C", margin: 900 },
  { zone: "Zone D", margin: 1850 },
  { zone: "Zone E", margin: 4200 },
  { zone: "Zone F", margin: 930 },
];

export type HeatCell = { id: string; label: string; risk: "Low" | "Medium" | "High" };

export const heatmapZones: HeatCell[] = [
  { id: "1", label: "Entrance", risk: "Low" },
  { id: "2", label: "Promo Wall", risk: "Medium" },
  { id: "3", label: "Apparel", risk: "High" },
  { id: "4", label: "Beauty", risk: "High" },
  { id: "5", label: "Electronics", risk: "High" },
  { id: "6", label: "Footwear", risk: "Medium" },
  { id: "7", label: "Aisle 1", risk: "Low" },
  { id: "8", label: "Aisle 2", risk: "Medium" },
  { id: "9", label: "Fitting Rooms", risk: "High" },
  { id: "10", label: "Home Goods", risk: "Low" },
  { id: "11", label: "Stationery", risk: "Low" },
  { id: "12", label: "Checkout", risk: "Low" },
];
