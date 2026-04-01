import { mockOrders, remittanceData } from "../data/mockData";
import { COURIERS, PAYMENT_STATUS } from "../constants";
import { MetricCard, StatusBadge, HealthScore, CourierLogo, Badge } from "../components/ui";

export default function DashboardView() {
  const pendingCount = mockOrders.filter((o) => o.status === "pending").length;
  const inTransitCount = mockOrders.filter((o) =>
    ["shipped", "in_transit", "out_for_delivery"].includes(o.status)
  ).length;
  const deliveredCount = mockOrders.filter((o) => o.status === "delivered").length;
  const rtoCount = mockOrders.filter((o) => o.status === "rto").length;
  const totalRevenue = mockOrders.reduce((s, o) => s + o.amount, 0);

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Dashboard</h1>
        <p className="text-[13px] text-gray-400 mt-1">Real-time overview of your shipment operations</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-5 gap-3.5 mb-7">
        <MetricCard label="Pending" value={pendingCount} sub="Awaiting dispatch" accent="#F59E0B" />
        <MetricCard label="In Transit" value={inTransitCount} sub="Across all couriers" accent="#3B82F6" />
        <MetricCard label="Delivered" value={deliveredCount} sub="This week" accent="#3caf02" />
        <MetricCard label="RTO" value={rtoCount} sub="Action required" accent="#b20000" />
        <MetricCard
          label="Revenue"
          value={"₹" + totalRevenue.toLocaleString("en-IN")}
          sub="This month"
          accent="#8919FA"
        />
      </div>

      {/* Health Score Explainer */}
      <div className="bg-white border border-gray-200 rounded-xl px-5 py-4 mb-5">
        <div className="text-sm font-semibold text-gray-900 mb-2.5">Customer Health Score</div>
        <div className="grid grid-cols-3 gap-3.5">
          {[
            {
              range: "80-100",
              label: "Healthy",
              color: "#3caf02",
              bg: "#D1FAE5",
              desc: "Consistent orders, on-time payments, low RTO, repeat buyer",
            },
            {
              range: "60-79",
              label: "Moderate",
              color: "#F59E0B",
              bg: "#FEF3C7",
              desc: "Occasional delays, partial payments, some returns",
            },
            {
              range: "0-59",
              label: "At Risk",
              color: "#b20000",
              bg: "#FEE2E2",
              desc: "High RTO rate, COD failures, disputes, inactive",
            },
          ].map((s) => (
            <div
              key={s.label}
              className="p-3.5 rounded-lg"
              style={{ background: s.bg + "60", border: "1px solid " + s.bg }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xl font-extrabold" style={{ color: s.color }}>
                  {s.range}
                </span>
                <Badge bg={s.bg} color={s.color}>
                  {s.label}
                </Badge>
              </div>
              <div className="text-xs text-gray-500 leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
        <div className="text-[11px] text-gray-400 mt-2.5">
          Factors: Order frequency (25%) | Payment behavior (25%) | RTO rate (25%) | Account age (15%) | Disputes (10%)
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-5">
        {/* Recent Orders */}
        <div className="bg-white border border-gray-200 rounded-xl px-5 py-5">
          <div className="text-sm font-semibold text-gray-900 mb-4">Recent orders</div>
          {mockOrders.slice(0, 5).map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div className="text-[13px] font-semibold text-[#8919FA] font-mono">{order.id}</div>
                <div className="text-xs text-gray-500">{order.customer}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-semibold text-gray-900">
                  {"₹" + order.amount.toLocaleString("en-IN")}
                </span>
                <StatusBadge status={order.status} />
              </div>
            </div>
          ))}
        </div>

        {/* Courier Performance */}
        <div className="bg-white border border-gray-200 rounded-xl px-5 py-5">
          <div className="text-sm font-semibold text-gray-900 mb-4">Courier performance</div>
          {Object.entries(COURIERS).map(([key, c]) => {
            const perf = remittanceData.find((r) => r.courier === key);
            const rate = perf ? Math.round((perf.remitted / perf.collected) * 100) : 0;
            return (
              <div key={key} className="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-b-0">
                <CourierLogo courier={key} size={28} />
                <div className="flex-1">
                  <div className="text-[13px] font-medium text-gray-900">{c.name}</div>
                  <div className="w-full h-1 rounded bg-gray-100 mt-1">
                    <div
                      className="h-full rounded transition-all duration-700"
                      style={{ width: rate + "%", background: c.color }}
                    />
                  </div>
                </div>
                <span
                  className="text-xs font-semibold"
                  style={{ color: rate === 100 ? "#3caf02" : "#F59E0B" }}
                >
                  {rate}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
