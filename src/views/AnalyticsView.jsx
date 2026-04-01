import { useState } from "react";
import { remittanceData, courierAnalytics } from "../data/mockData";
import { COURIERS } from "../constants";
import { CourierLogo, Badge, ExportButton } from "../components/ui";

export default function AnalyticsView() {
  const [period, setPeriod] = useState("month");
  const [courierFilter, setCourierFilter] = useState("all");

  const deliveryStats = [
    { label: "Success rate", value: "87%", change: "+3.2%" },
    { label: "Avg delivery", value: "3.4 days", change: "-0.6 days" },
    { label: "RTO rate", value: "8.2%", change: "-1.1%" },
    { label: "Avg cost", value: "\u20B9152", change: "-\u20B912" },
    { label: "Total orders", value: "499", change: "+47" },
    {
      label: "COD collected",
      value: "\u20B9" + remittanceData.reduce((s, r) => s + r.collected, 0).toLocaleString("en-IN"),
      change: "+12%",
    },
  ];

  const chartData = [
    { month: "Oct", delivered: 186, rto: 18 },
    { month: "Nov", delivered: 210, rto: 22 },
    { month: "Dec", delivered: 248, rto: 19 },
    { month: "Jan", delivered: 224, rto: 16 },
    { month: "Feb", delivered: 267, rto: 21 },
    { month: "Mar", delivered: 289, rto: 14 },
  ];

  const maxVal = Math.max(...chartData.map((d) => d.delivered));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Analytics</h1>
          <p className="text-[13px] text-gray-400 mt-1">Delivery performance, costs & courier insights</p>
        </div>
        <div className="flex gap-2.5">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white cursor-pointer focus:outline-none focus:border-[#8919FA]"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
          <ExportButton label="Export" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3.5 mb-6">
        {deliveryStats.map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl px-5 py-4">
            <div className="text-xs text-gray-500 font-medium mb-1">{s.label}</div>
            <div className="text-[22px] font-bold text-gray-900">{s.value}</div>
            <div className="text-xs text-[#3caf02] font-medium">{s.change} vs last period</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
        <div className="text-sm font-semibold text-gray-900 mb-5">Delivery vs RTO trend</div>
        <div className="flex items-end gap-4 h-[200px] pb-9 relative">
          <div className="absolute bottom-[30px] left-0 right-0 h-px bg-gray-100" />
          {chartData.map((d) => (
            <div key={d.month} className="flex-1 flex flex-col items-center gap-1 relative">
              <div className="flex gap-1 items-end h-[160px]">
                <div
                  title={"Delivered: " + d.delivered}
                  className="w-6 bg-[#8919FA] rounded-t transition-all duration-500"
                  style={{ height: (d.delivered / maxVal) * 100 + "%" }}
                />
                <div
                  title={"RTO: " + d.rto}
                  className="w-6 bg-[#D8B4FE] rounded-t transition-all duration-500"
                  style={{ height: (d.rto / maxVal) * 100 + "%" }}
                />
              </div>
              <span className="text-[11px] text-gray-400 mt-1">{d.month}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-5 mt-3 justify-center">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <div className="w-3 h-3 rounded bg-[#8919FA]" /> Delivered
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <div className="w-3 h-3 rounded bg-[#C084FC]" /> RTO
          </div>
        </div>
      </div>

      {/* Courier Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-200 flex justify-between items-center">
          <div className="text-sm font-semibold text-gray-900">Courier Partner Analytics</div>
          <select
            value={courierFilter}
            onChange={(e) => setCourierFilter(e.target.value)}
            className="px-2.5 py-1.5 border border-gray-200 rounded-md text-xs bg-white cursor-pointer focus:outline-none focus:border-[#8919FA]"
          >
            <option value="all">All Couriers</option>
            {Object.entries(COURIERS).map(([k, c]) => (
              <option key={k} value={k}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {["Courier", "Orders", "Delivered", "RTO", "Success %", "Avg Days", "Avg Cost"].map((h) => (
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
            {Object.entries(courierAnalytics)
              .filter(([k]) => courierFilter === "all" || k === courierFilter)
              .map(([key, data]) => (
                <tr key={key} className="border-b border-gray-100">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <CourierLogo courier={key} size={28} />
                      <span className="font-medium text-gray-900">{COURIERS[key].name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-gray-900">{data.orders}</td>
                  <td className="px-4 py-3.5 text-[#3caf02] font-medium">{data.delivered}</td>
                  <td className="px-4 py-3.5 text-[#b20000] font-medium">{data.rto}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-1.5 rounded bg-gray-200 overflow-hidden">
                        <div
                          className="h-full rounded"
                          style={{
                            width: data.successRate + "%",
                            background:
                              data.successRate >= 90
                                ? "#3caf02"
                                : data.successRate >= 80
                                ? "#F59E0B"
                                : "#b20000",
                          }}
                        />
                      </div>
                      <span
                        className="text-xs font-semibold"
                        style={{
                          color:
                            data.successRate >= 90
                              ? "#3caf02"
                              : data.successRate >= 80
                              ? "#F59E0B"
                              : "#b20000",
                        }}
                      >
                        {data.successRate}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-gray-500">{data.avgDays} days</td>
                  <td className="px-4 py-3.5 font-semibold text-gray-900">{"\u20B9" + data.avgCost}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
