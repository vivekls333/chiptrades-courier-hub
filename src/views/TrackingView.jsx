import { useState } from "react";
import { mockOrders } from "../data/mockData";
import { COURIERS, PAYMENT_STATUS } from "../constants";
import { StatusBadge, CourierLogo } from "../components/ui";

export default function TrackingView() {
  const shippedOrders = mockOrders.filter((o) => o.awb);
  const [selectedId, setSelectedId] = useState(shippedOrders[0]?.id || null);
  const [manualAwb, setManualAwb] = useState("");
  const [copied, setCopied] = useState(false);

  const activeOrder = shippedOrders.find((o) => o.id === selectedId);

  const steps = [
    { status: "Order placed", time: "Mar 30, 11:00 AM", location: "Mumbai", done: true },
    { status: "Picked up", time: "Mar 30, 4:30 PM", location: "Mumbai Hub", done: true },
    { status: "In transit", time: "Mar 31, 8:00 AM", location: "Nagpur Transit", done: true },
    {
      status: "In transit",
      time: "Mar 31, 6:45 PM",
      location: (activeOrder?.city || "Dest") + " Hub",
      done: activeOrder?.status !== "shipped",
    },
    {
      status: "Out for delivery",
      time: activeOrder?.status === "out_for_delivery" ? "Today, 9:20 AM" : "--",
      location: activeOrder?.city || "--",
      done: false,
      active: activeOrder?.status === "out_for_delivery",
    },
    {
      status: "Delivered",
      time: activeOrder?.status === "delivered" ? "Today, 12:30 PM" : "--",
      location: "--",
      done: activeOrder?.status === "delivered",
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Shipment tracking</h1>
        <p className="text-[13px] text-gray-400 mt-1">Track any shipment by order or AWB</p>
      </div>

      <div className="grid grid-cols-[280px_1fr] gap-5">
        {/* Left Sidebar */}
        <div>
          <div className="bg-white border border-gray-200 rounded-xl p-3.5 mb-3.5">
            <input
              value={manualAwb}
              onChange={(e) => setManualAwb(e.target.value)}
              placeholder="Enter AWB manually..."
              className="w-full px-2.5 py-2 border border-gray-200 rounded-lg text-xs font-mono focus:outline-none focus:border-[#8919FA]"
            />
          </div>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
              Shipped Orders ({shippedOrders.length})
            </div>
            {shippedOrders.map((o) => (
              <div
                key={o.id}
                onClick={() => setSelectedId(o.id)}
                className={`px-4 py-3 cursor-pointer border-b border-gray-50 transition-all ${
                  selectedId === o.id
                    ? "bg-[#F3E8FF] border-l-[3px] border-l-[#8919FA]"
                    : "bg-transparent border-l-[3px] border-l-transparent hover:bg-gray-50"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono font-semibold text-xs text-[#8919FA]">{o.id}</span>
                  <StatusBadge status={o.status} />
                </div>
                <div className="text-[11px] text-gray-500 mt-1">
                  {o.customer} | {o.city}
                </div>
                <div className="text-[10px] text-gray-400 font-mono mt-0.5">AWB: {o.awb}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        {activeOrder ? (
          <div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 mb-4">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <CourierLogo courier={activeOrder.courier} size={36} />
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {COURIERS[activeOrder.courier]?.name}
                    </div>
                    <div className="text-[11px] text-gray-400 font-mono">{activeOrder.awb}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={activeOrder.status} />
                  <button
                    onClick={() => {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="px-3 py-1.5 border border-gray-200 rounded-md bg-white text-[11px] font-medium cursor-pointer text-gray-600 hover:bg-gray-50"
                  >
                    {copied ? "\u2713 Copied" : "Copy AWB"}
                  </button>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative pl-6">
                {steps.map((step, i) => (
                  <div key={i} className="relative" style={{ paddingBottom: i < steps.length - 1 ? 24 : 0 }}>
                    <div
                      className="absolute rounded-full z-10"
                      style={{
                        left: -24,
                        top: 2,
                        width: 12,
                        height: 12,
                        background: step.active ? "#8919FA" : step.done ? "#3caf02" : "#E5E7EB",
                        border: step.active ? "3px solid #C084FC" : "none",
                      }}
                    />
                    {i < steps.length - 1 && (
                      <div
                        className="absolute"
                        style={{
                          left: -19,
                          top: 16,
                          width: 2,
                          height: "calc(100% - 8px)",
                          background: step.done ? "#3caf02" : "#E5E7EB",
                        }}
                      />
                    )}
                    <div>
                      <div
                        className={`text-[13px] ${step.active ? "font-semibold" : "font-medium"} ${
                          step.done || step.active ? "text-gray-900" : "text-gray-400"
                        }`}
                      >
                        {step.status}
                      </div>
                      <div className="text-[11px] text-gray-400">
                        {step.time} | {step.location}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipment Info */}
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="text-sm font-semibold text-gray-900 mb-4">Shipment info</div>
              <div className="grid gap-2.5">
                {[
                  ["Order", activeOrder.id],
                  ["Customer", activeOrder.customer],
                  ["Destination", activeOrder.city],
                  ["Weight", activeOrder.weight + " kg"],
                  [
                    "Payment",
                    PAYMENT_STATUS[activeOrder.payment].label +
                      " - ₹" +
                      activeOrder.amount.toLocaleString("en-IN"),
                  ],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between py-1 border-b border-gray-50">
                    <span className="text-[13px] text-gray-400">{l}</span>
                    <span className="text-[13px] font-medium text-gray-900">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl p-16 text-center">
            <div className="text-3xl opacity-20 mb-2">&bull;</div>
            <div className="text-sm text-gray-400">Select an order to view tracking</div>
          </div>
        )}
      </div>
    </div>
  );
}
