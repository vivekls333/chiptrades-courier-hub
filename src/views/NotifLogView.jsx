import { useState } from "react";
import { mockOrders } from "../data/mockData";
import { WA_FLOW_STEPS } from "../constants";
import { MetricCard, Badge, ExportButton } from "../components/ui";

export default function NotifLogView() {
  const [filterOrder, setFilterOrder] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const allLogs = mockOrders.flatMap((o) =>
    (o.notifLog || []).map((n) => ({ ...n, orderId: o.id, customer: o.customer }))
  );

  const filtered = allLogs.filter((log) => {
    if (filterOrder !== "all" && log.orderId !== filterOrder) return false;
    if (filterStatus !== "all" && log.status !== filterStatus) return false;
    return true;
  });

  const sentCount = allLogs.filter((l) => l.status === "sent").length;
  const failedCount = allLogs.filter((l) => l.status === "failed").length;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Notification Log</h1>
          <p className="text-[13px] text-gray-400 mt-1">Per-order, per-step WhatsApp message log</p>
        </div>
        <ExportButton label="Export log" />
      </div>

      <div className="grid grid-cols-3 gap-3.5 mb-5">
        <MetricCard label="Total Sent" value={sentCount} sub="Across all orders" accent="#25D366" />
        <MetricCard label="Failed" value={failedCount} sub="Needs resend" accent="#b20000" />
        <MetricCard label="Orders" value={mockOrders.length} sub="With notifications" accent="#3B82F6" />
      </div>

      <div className="flex gap-2.5 mb-4">
        <select
          value={filterOrder}
          onChange={(e) => setFilterOrder(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white cursor-pointer focus:outline-none focus:border-[#8919FA]"
        >
          <option value="all">All Orders</option>
          {mockOrders.map((o) => (
            <option key={o.id} value={o.id}>
              {o.id} - {o.customer}
            </option>
          ))}
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white cursor-pointer focus:outline-none focus:border-[#8919FA]"
        >
          <option value="all">All Statuses</option>
          <option value="sent">Sent</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {["Order", "Customer", "Step", "Channel", "Time", "Status", ""].map((h) => (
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
            {filtered.map((log, i) => {
              const stepInfo = WA_FLOW_STEPS.find((s) => s.id === log.step);
              return (
                <tr key={log.orderId + "-" + log.step + "-" + i} className="border-b border-gray-100">
                  <td className="px-4 py-3 font-semibold font-mono text-[#8919FA] text-xs">{log.orderId}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{log.customer}</td>
                  <td className="px-4 py-3 text-xs font-medium text-gray-900">{stepInfo?.label || log.step}</td>
                  <td className="px-4 py-3">
                    <Badge bg="#25D36618" color="#25D366" small>
                      WhatsApp
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400">{log.time}</td>
                  <td className="px-4 py-3">
                    <Badge
                      bg={log.status === "sent" ? "#D1FAE5" : "#FEE2E2"}
                      color={log.status === "sent" ? "#065F46" : "#991B1B"}
                      small
                    >
                      {log.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    {log.status === "failed" && (
                      <button className="px-2.5 py-1 rounded-md text-[10px] font-semibold cursor-pointer border-none bg-[#8919FA] text-white hover:bg-[#7815d9] transition-colors">
                        Resend
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-10 py-10 text-center text-gray-400">
                  No notifications match.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
