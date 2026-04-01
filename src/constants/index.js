export const COURIERS = {
  xpressbees: { name: "XpressBees", color: "#F59E0B", logo: "XB" },
  delhivery: { name: "Delhivery", color: "#3B82F6", logo: "DL" },
  ecom: { name: "Ecom Express", color: "#10B981", logo: "EE" },
  shiprocket: { name: "Shiprocket", color: "#8224e3", logo: "SR" },
  bluedart: { name: "BlueDart", color: "#EF4444", logo: "BD" },
};

export const SYSTEM_STATUSES = {
  pending: { label: "Pending", bg: "#FEF3C7", color: "#92400E", dot: "#F59E0B" },
  processing: { label: "Processing", bg: "#DBEAFE", color: "#1E40AF", dot: "#3B82F6" },
  shipped: { label: "Shipped", bg: "#D1FAE5", color: "#065F46", dot: "#10B981" },
  in_transit: { label: "In Transit", bg: "#E0E7FF", color: "#3730A3", dot: "#6366F1" },
  out_for_delivery: { label: "Out for Delivery", bg: "#FEE2E2", color: "#991B1B", dot: "#EF4444" },
  delivered: { label: "Delivered", bg: "#D1FAE5", color: "#065F46", dot: "#3caf02" },
  rto: { label: "RTO", bg: "#FEE2E2", color: "#991B1B", dot: "#b20000" },
  cancelled: { label: "Cancelled", bg: "#F3F4F6", color: "#6B7280", dot: "#9CA3AF" },
};

export const DEFAULT_STATUS_MAP = {
  xpressbees: [
    { courierStatus: "Shipment Booked", systemStatus: "processing", active: true },
    { courierStatus: "Picked Up", systemStatus: "shipped", active: true },
    { courierStatus: "In Transit", systemStatus: "in_transit", active: true },
    { courierStatus: "Reached Destination Hub", systemStatus: "in_transit", active: true },
    { courierStatus: "Out For Delivery", systemStatus: "out_for_delivery", active: true },
    { courierStatus: "Delivered", systemStatus: "delivered", active: true },
    { courierStatus: "RTO Initiated", systemStatus: "rto", active: true },
    { courierStatus: "RTO Delivered", systemStatus: "rto", active: true },
    { courierStatus: "Cancelled", systemStatus: "cancelled", active: true },
  ],
  delhivery: [
    { courierStatus: "Manifested", systemStatus: "processing", active: true },
    { courierStatus: "In Transit", systemStatus: "in_transit", active: true },
    { courierStatus: "Reached", systemStatus: "in_transit", active: true },
    { courierStatus: "Dispatched", systemStatus: "shipped", active: true },
    { courierStatus: "Out for Delivery", systemStatus: "out_for_delivery", active: true },
    { courierStatus: "Delivered", systemStatus: "delivered", active: true },
    { courierStatus: "RTO", systemStatus: "rto", active: true },
    { courierStatus: "Pending", systemStatus: "pending", active: true },
  ],
  ecom: [
    { courierStatus: "Booking Confirmed", systemStatus: "processing", active: true },
    { courierStatus: "Picked Up", systemStatus: "shipped", active: true },
    { courierStatus: "Hub Received", systemStatus: "in_transit", active: true },
    { courierStatus: "Out for Delivery", systemStatus: "out_for_delivery", active: true },
    { courierStatus: "Delivered", systemStatus: "delivered", active: true },
    { courierStatus: "Non Delivery", systemStatus: "rto", active: true },
    { courierStatus: "RTO In Transit", systemStatus: "rto", active: true },
  ],
  shiprocket: [
    { courierStatus: "AWB Assigned", systemStatus: "processing", active: true },
    { courierStatus: "Pickup Scheduled", systemStatus: "processing", active: true },
    { courierStatus: "Picked Up", systemStatus: "shipped", active: true },
    { courierStatus: "In Transit", systemStatus: "in_transit", active: true },
    { courierStatus: "Out for Delivery", systemStatus: "out_for_delivery", active: true },
    { courierStatus: "Delivered", systemStatus: "delivered", active: true },
    { courierStatus: "RTO Initiated", systemStatus: "rto", active: true },
    { courierStatus: "RTO Delivered", systemStatus: "rto", active: true },
    { courierStatus: "Cancelled", systemStatus: "cancelled", active: true },
    { courierStatus: "Lost", systemStatus: "rto", active: true },
  ],
  bluedart: [
    { courierStatus: "Shipment Created", systemStatus: "processing", active: true },
    { courierStatus: "Soft Data Upload", systemStatus: "processing", active: true },
    { courierStatus: "Picked Up", systemStatus: "shipped", active: true },
    { courierStatus: "Connection Received", systemStatus: "in_transit", active: true },
    { courierStatus: "In Transit", systemStatus: "in_transit", active: true },
    { courierStatus: "Out for Delivery", systemStatus: "out_for_delivery", active: true },
    { courierStatus: "Delivered", systemStatus: "delivered", active: true },
    { courierStatus: "Undelivered", systemStatus: "rto", active: true },
    { courierStatus: "RTO", systemStatus: "rto", active: true },
  ],
};

export const PAYMENT_STATUS = {
  paid: { label: "Paid", bg: "#D1FAE5", color: "#065F46" },
  cod: { label: "COD", bg: "#FEF3C7", color: "#92400E" },
  partial: { label: "Partial", bg: "#E0E7FF", color: "#3730A3" },
};

export const ROLES = {
  admin: { label: "Admin" },
  warehouse: { label: "Warehouse" },
  accounts: { label: "Accounts" },
};

export const PACKAGE_PRESETS = [
  { id: "small", name: "Small Box", l: 20, w: 15, h: 10, icon: "S" },
  { id: "medium", name: "Medium Box", l: 35, w: 25, h: 20, icon: "M" },
  { id: "large", name: "Large Box", l: 50, w: 40, h: 30, icon: "L" },
  { id: "keyboard", name: "Keyboard Pack", l: 50, w: 20, h: 8, icon: "KB" },
  { id: "monitor", name: "Monitor Box", l: 70, w: 50, h: 15, icon: "MN" },
  { id: "bulk_acc", name: "Bulk Accessories", l: 60, w: 45, h: 35, icon: "BK" },
];

export const WA_FLOW_STEPS = [
  { id: "order_placed", label: "Order Placed", template: "order_confirmation", trigger: "WooCommerce webhook", delay: "Instant", category: "utility" },
  { id: "payment_confirmed", label: "Payment Confirmed", template: "payment_confirmation", trigger: "Payment gateway callback", delay: "Instant", category: "utility" },
  { id: "processing", label: "Processing Started", template: "order_processing", trigger: "Admin status change", delay: "Instant", category: "utility" },
  { id: "shipped", label: "Shipping Confirmation", template: "shipping_confirmation", trigger: "AWB generated", delay: "Instant", category: "utility" },
  { id: "in_transit", label: "In Transit Update", template: "in_transit_update", trigger: "Courier webhook", delay: "On status change", category: "utility" },
  { id: "out_for_delivery", label: "Out for Delivery", template: "out_for_delivery", trigger: "Courier webhook", delay: "Morning of delivery", category: "utility" },
  { id: "delivered", label: "Delivery Confirmation", template: "delivery_confirmation", trigger: "Courier webhook", delay: "Instant", category: "utility" },
  { id: "feedback_day0", label: "Feedback Request", template: "feedback_day0", trigger: "Cron job", delay: "Same day evening", category: "utility" },
  { id: "review_day3", label: "Review Request", template: "review_day3", trigger: "Cron job", delay: "Day 3 post-delivery", category: "marketing" },
  { id: "review_day6", label: "Final Review Nudge", template: "review_day6", trigger: "Cron job", delay: "Day 6 post-delivery", category: "marketing" },
  { id: "delivery_failed", label: "Delivery Failed", template: "delivery_failed", trigger: "Courier webhook", delay: "Instant", category: "utility" },
  { id: "cart_abandoned", label: "Abandoned Cart", template: "cart_recovery", trigger: "WooCommerce hook", delay: "2hr / 6hr / 24hr", category: "utility" },
];

export const ACCESSIBLE_PAGES = {
  admin: ["dashboard", "orders", "rates", "tracking", "remittance", "notif_flow", "notif_log", "analytics", "status_master", "presets", "notifications"],
  warehouse: ["dashboard", "orders", "rates", "tracking", "presets", "notifications"],
  accounts: ["dashboard", "remittance", "analytics", "notifications"],
};
