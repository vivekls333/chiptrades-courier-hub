import { useState } from "react";
import { mockOrders } from "../data/mockData";
import { PAYMENT_STATUS } from "../constants";
import { StatusBadge, HealthScore, Badge, TabBar, ExportButton } from "../components/ui";
import OrderDetailView from "./OrderDetailView";

export default function OrdersView() {
  const [filter, setFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const getFiltered = () => {
    let orders = mockOrders;
    if (filter === "shipped")
      orders = orders.filter((o) => ["shipped", "in_transit", "out_for_delivery"].includes(o.status));
    else if (filter !== "all") orders = orders.filter((o) => o.status === filter);
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      orders = orders.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customer.toLowerCase().includes(q) ||
          o.city.toLowerCase().includes(q)
      );
    }
    return orders;
  };

  const filtered = getFiltered();

  const tabs = [
    { id: "all", label: "All", count: mockOrders.length },
    { id: "pending", label: "Pending", count: mockOrders.filter((o) => o.status === "pending").length },
    { id: "processing", label: "Processing", count: mockOrders.filter((o) => o.status === "processing").length },
    {
      id: "shipped",
      label: "In Transit",
      count: mockOrders.filter((o) => ["shipped", "in_transit", "out_for_delivery"].includes(o.status)).length,
    },
    { id: "delivered", label: "Delivered", count: mockOrders.filter((o) => o.status === "delivered").length },
    { id: "rto", label: "RTO", count: mockOrders.filter((o) => o.status === "rto").length },
  ];

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => setSyncing(false), 2000);
  };

  if (selectedOrder) return <OrderDetailView order={selectedOrder} onBack={() => setSelectedOrder(null)} />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Order queue</h1>
          <p className="text-[13px] text-gray-400 mt-1">Manage and process shipments</p>
        </div>
        <div className="flex gap-2.5">
          <ExportButton label="Export orders" />
          <button
            onClick={handleSync}
            disabled={syncing}
            className={`px-5 py-2.5 border-none rounded-lg text-[13px] font-semibold flex items-center gap-1.5 ${
              syncing ? "bg-gray-300 cursor-default" : "bg-gray-900 cursor-pointer hover:bg-gray-800"
            } text-white transition-colors`}
          >
            <span className={syncing ? "" : ""}>{syncing ? "..." : "\u21BB"}</span>
            {syncing ? "Syncing" : "Sync Orders"}
          </button>
        </div>
      </div>

      <div className="mb-3.5">
        <input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by Order ID, Customer, City..."
          className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-[13px] bg-white focus:outline-none focus:border-[#8919FA] transition-colors"
        />
      </div>

      <TabBar tabs={tabs} active={filter} onChange={setFilter} />

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {["Order", "Customer", "Items", "Amount", "Weight", "Status", "Health", "Payment"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wide"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr
                key={order.id}
                onClick={() => setSelectedOrder(order)}
                className="border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50"
              >
                <td className="px-4 py-3.5 font-semibold font-mono text-[#8919FA]">{order.id}</td>
                <td className="px-4 py-3.5">
                  <div className="font-medium text-gray-900">{order.customer}</div>
                  <div className="text-[11px] text-gray-400">{order.city}</div>
                </td>
                <td className="px-4 py-3.5 text-gray-500 max-w-[160px] overflow-hidden text-ellipsis whitespace-nowrap">
                  {order.items}
                </td>
                <td className="px-4 py-3.5 font-semibold text-gray-900">
                  {"₹" + order.amount.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3.5 text-gray-500">{order.weight} kg</td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-4 py-3.5">
                  <HealthScore score={order.healthScore} />
                </td>
                <td className="px-4 py-3.5">
                  <Badge bg={PAYMENT_STATUS[order.payment].bg} color={PAYMENT_STATUS[order.payment].color}>
                    {PAYMENT_STATUS[order.payment].label}
                  </Badge>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-10 py-10 text-center text-gray-400 text-[13px]">
                  No orders match.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
