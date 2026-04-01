import { useState } from "react";
import { remittanceData } from "../data/mockData";
import { COURIERS } from "../constants";
import { MetricCard, CourierLogo, Badge, ExportButton } from "../components/ui";

export default function RemittanceView() {
  const [drillCourier, setDrillCourier] = useState(null);

  const totalCollected = remittanceData.reduce((s, r) => s + r.collected, 0);
  const totalRemitted = remittanceData.reduce((s, r) => s + r.remitted, 0);
  const totalPending = remittanceData.reduce((s, r) => s + r.pending, 0);

  const drillData = drillCourier ? remittanceData.find((r) => r.courier === drillCourier) : null;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">COD remittance</h1>
          <p className="text-[13px] text-gray-400 mt-1">Track COD collections and payouts</p>
        </div>
        <ExportButton label="Export" />
      </div>

      <div className="grid grid-cols-3 gap-3.5 mb-6">
        <MetricCard
          label="Collected"
          value={"₹" + totalCollected.toLocaleString("en-IN")}
          sub="This month"
          accent="#3B82F6"
        />
        <MetricCard
          label="Remitted"
          value={"₹" + totalRemitted.toLocaleString("en-IN")}
          sub={Math.round((totalRemitted / totalCollected) * 100) + "% settled"}
          accent="#3caf02"
        />
        <MetricCard
          label="Pending"
          value={"₹" + totalPending.toLocaleString("en-IN")}
          sub="Awaiting payout"
          accent="#b20000"
        />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-5">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {["Courier", "Orders", "Collected", "Remitted", "Pending", "Status", ""].map((h) => (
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
            {remittanceData.map((r) => (
              <tr key={r.courier} className="border-b border-gray-100">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <CourierLogo courier={r.courier} size={28} />
                    <span className="font-medium text-gray-900">{COURIERS[r.courier].name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-gray-500">{r.orders}</td>
                <td className="px-4 py-3.5 font-semibold text-gray-900">
                  {"₹" + r.collected.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3.5 text-[#3caf02] font-medium">
                  {"₹" + r.remitted.toLocaleString("en-IN")}
                </td>
                <td
                  className="px-4 py-3.5 font-semibold"
                  style={{ color: r.pending > 0 ? "#b20000" : "#3caf02" }}
                >
                  {"₹" + r.pending.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3.5">
                  <Badge
                    bg={r.pending === 0 ? "#D1FAE5" : "#FEF3C7"}
                    color={r.pending === 0 ? "#065F46" : "#92400E"}
                  >
                    {r.pending === 0 ? "Settled" : "Pending"}
                  </Badge>
                </td>
                <td className="px-4 py-3.5">
                  {r.pending > 0 && (
                    <button
                      onClick={() => setDrillCourier(drillCourier === r.courier ? null : r.courier)}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-semibold cursor-pointer border transition-colors ${
                        drillCourier === r.courier
                          ? "bg-gray-900 text-white border-gray-900"
                          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      {drillCourier === r.courier ? "Hide" : "View"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {drillData && drillData.unmatchedOrders.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl px-5 py-5">
          <div className="flex items-center gap-2.5 mb-4">
            <CourierLogo courier={drillCourier} size={28} />
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {COURIERS[drillCourier].name} - Unmatched
              </div>
              <div className="text-xs text-gray-400">
                {"₹" + drillData.pending.toLocaleString("en-IN")} pending
              </div>
            </div>
          </div>
          <div className="grid gap-2">
            {drillData.unmatchedOrders.map((o) => (
              <div
                key={o.id}
                className={`flex items-center justify-between p-3.5 rounded-lg ${
                  o.status === "overdue"
                    ? "border border-red-200 bg-red-50"
                    : "border border-gray-200 bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span className="font-mono font-semibold text-[13px] text-[#8919FA]">{o.id}</span>
                  <span className="text-[13px] font-semibold text-gray-900">
                    {"₹" + o.amount.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-gray-400">Expected: {o.expected}</span>
                </div>
                <Badge
                  bg={o.status === "overdue" ? "#FEE2E2" : "#FEF3C7"}
                  color={o.status === "overdue" ? "#991B1B" : "#92400E"}
                >
                  {o.status === "overdue" ? "Overdue" : "Due"}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
