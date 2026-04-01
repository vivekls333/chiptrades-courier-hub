import { useState, useRef } from "react";
import { mockRates } from "../data/mockData";
import { COURIERS, PAYMENT_STATUS, PACKAGE_PRESETS } from "../constants";
import { StatusBadge, HealthScore, Badge, CourierLogo, Modal, PresetIcon } from "../components/ui";

export default function OrderDetailView({ order, onBack }) {
  const [showCourierModal, setShowCourierModal] = useState(false);
  const [selectedCourier, setSelectedCourier] = useState(null);
  const [booked, setBooked] = useState(!!order.awb);
  const [dims, setDims] = useState(order.dims || { l: "", w: "", h: "" });
  const [weight, setWeight] = useState(order.weight || "");
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [copied, setCopied] = useState(false);
  const generatedAwb = useRef(order.awb || "XB" + Math.floor(Math.random() * 900000000 + 100000000));

  const volumetric = dims.l && dims.w && dims.h ? ((dims.l * dims.w * dims.h) / 5000).toFixed(1) : "--";
  const chargeableWeight =
    dims.l && dims.w && dims.h
      ? Math.max(parseFloat(weight) || 0, parseFloat(volumetric) || 0).toFixed(1)
      : weight;
  const canFetchRates = dims.l && dims.w && dims.h && weight;

  const applyPreset = (p) => {
    setSelectedPreset(p.id);
    setDims({ l: p.l, w: p.w, h: p.h });
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 py-1.5 bg-transparent border-none cursor-pointer text-[13px] text-gray-500 mb-4 hover:text-gray-700"
      >
        &larr; Back to orders
      </button>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Order {order.id}</h1>
          <p className="text-[13px] text-gray-400 mt-1">
            {order.date} &middot; {order.customer}
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <StatusBadge status={order.status} />
          {!booked && (
            <button
              onClick={() => canFetchRates && setShowCourierModal(true)}
              disabled={!canFetchRates}
              className={`px-4 py-2 border-none rounded-lg text-xs font-semibold ${
                canFetchRates
                  ? "bg-[#8919FA] text-white cursor-pointer hover:bg-[#7815d9]"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              } transition-colors`}
            >
              {canFetchRates ? "Fetch Rates & Book" : "Fill dims first"}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-6">
        {/* Customer Details */}
        <div className="bg-white border border-gray-200 rounded-xl px-5 py-5">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3.5">Customer details</div>
          <div className="grid gap-2.5">
            {[
              ["Name", order.customer],
              ["City", order.city],
              ["Phone", order.phone],
              ["GSTIN", order.gstin],
            ].map(([l, v]) => (
              <div key={l} className="flex justify-between">
                <span className="text-[13px] text-gray-400">{l}</span>
                <span className="text-[13px] font-medium text-gray-900">{v}</span>
              </div>
            ))}
            <div className="flex justify-between items-center">
              <span className="text-[13px] text-gray-400">Health score</span>
              <HealthScore score={order.healthScore} showLabel />
            </div>
          </div>
        </div>

        {/* Shipment Details */}
        <div className="bg-white border border-gray-200 rounded-xl px-5 py-5">
          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3.5">Shipment details</div>

          {/* Presets */}
          <div className="mb-3.5">
            <div className="text-[11px] font-semibold text-gray-400 mb-2 uppercase tracking-wide">Quick preset</div>
            <div className="grid grid-cols-3 gap-1.5">
              {PACKAGE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => !booked && applyPreset(p)}
                  disabled={booked}
                  className={`p-2 rounded-lg cursor-pointer text-[10px] font-medium text-gray-600 text-center flex items-center justify-center gap-1.5 transition-all ${
                    selectedPreset === p.id
                      ? "border-2 border-[#8919FA] bg-[#F3E8FF]"
                      : "border border-gray-200 bg-gray-50"
                  } ${booked ? "opacity-50 cursor-default" : "hover:bg-gray-100"}`}
                >
                  <PresetIcon label={p.icon} size={22} selected={selectedPreset === p.id} />
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Dimensions */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: "L (cm)", value: dims.l, key: "l" },
              { label: "W (cm)", value: dims.w, key: "w" },
              { label: "H (cm)", value: dims.h, key: "h" },
              { label: "Wt (kg)", value: weight, key: "weight" },
            ].map((f) => (
              <div key={f.key}>
                <label className="text-[10px] font-semibold text-gray-400 block mb-1 uppercase tracking-wide">
                  {f.label}
                </label>
                <input
                  type="number"
                  value={f.value}
                  disabled={booked}
                  onChange={(e) =>
                    f.key === "weight"
                      ? setWeight(e.target.value)
                      : setDims({ ...dims, [f.key]: e.target.value })
                  }
                  className={`w-full px-2.5 py-2 border border-gray-200 rounded-lg text-[13px] ${
                    booked ? "bg-gray-50" : "bg-white"
                  } focus:outline-none focus:border-[#8919FA]`}
                />
              </div>
            ))}
          </div>

          {/* Volumetric Info */}
          <div className="grid grid-cols-2 gap-2 p-3 rounded-lg bg-gray-50 mb-2.5">
            <div>
              <div className="text-[10px] text-gray-400 uppercase">Volumetric</div>
              <div className="text-sm font-semibold text-gray-900">{volumetric} kg</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-400 uppercase">Chargeable</div>
              <div className="text-sm font-semibold text-[#8919FA]">{chargeableWeight} kg</div>
            </div>
          </div>

          {/* Amount & Payment */}
          <div>
            <div className="flex justify-between text-[13px] py-1">
              <span className="text-gray-400">Amount</span>
              <span className="font-semibold text-gray-900">{"₹" + order.amount.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-[13px] py-1">
              <span className="text-gray-400">Payment</span>
              <Badge bg={PAYMENT_STATUS[order.payment].bg} color={PAYMENT_STATUS[order.payment].color}>
                {PAYMENT_STATUS[order.payment].label}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Booked Confirmation */}
      {booked && (
        <div className="bg-green-50 border-2 border-green-300 rounded-xl p-7 text-center">
          <div className="text-4xl mb-2">&check;</div>
          <div className="text-base font-bold text-green-800 mb-1">Shipment booked</div>
          <div className="text-[13px] text-gray-500 mb-3">
            AWB: <span className="font-mono font-semibold text-gray-900">{generatedAwb.current}</span>
          </div>
          <div className="flex gap-2.5 justify-center">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium cursor-pointer hover:bg-gray-50">
              Print label
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium cursor-pointer hover:bg-gray-50"
            >
              {copied ? "\u2713 Copied!" : "Copy Tracking link/number"}
            </button>
          </div>
        </div>
      )}

      {/* Courier Modal */}
      <Modal
        open={showCourierModal}
        onClose={() => setShowCourierModal(false)}
        title={`Select Courier - ${order.id}`}
        width={600}
      >
        <div className="text-xs text-gray-400 mb-3.5">
          {order.city} | {chargeableWeight} kg | {order.payment === "cod" ? "COD" : "Prepaid"}
        </div>
        <div className="grid gap-2 mb-4">
          {[...mockRates]
            .sort((a, b) => a.rate - b.rate)
            .map((r, i) => {
              const scaledRate = Math.round((r.rate * (parseFloat(chargeableWeight) || 1)) / 5);
              return (
                <div
                  key={r.courier}
                  onClick={() => setSelectedCourier(r.courier)}
                  className={`flex items-center justify-between p-3.5 rounded-lg cursor-pointer transition-all ${
                    selectedCourier === r.courier
                      ? "border-2 border-[#8919FA] bg-[#F3E8FF]"
                      : i === 0
                      ? "border border-gray-200 bg-green-50"
                      : "border border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CourierLogo courier={r.courier} />
                    <div>
                      <div className="text-[13px] font-semibold text-gray-900">{COURIERS[r.courier].name}</div>
                      <div className="text-[11px] text-gray-400">
                        ETA: {r.eta} | {r.rating}*
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {i === 0 && (
                      <Badge bg="#D1FAE5" color="#065F46" small>
                        Cheapest
                      </Badge>
                    )}
                    {r.courier === "bluedart" && (
                      <Badge bg="#DBEAFE" color="#1E40AF" small>
                        Fastest
                      </Badge>
                    )}
                    <div className="text-lg font-bold text-gray-900 min-w-[65px] text-right">{"₹" + scaledRate}</div>
                  </div>
                </div>
              );
            })}
        </div>
        {selectedCourier && (
          <button
            onClick={() => {
              setBooked(true);
              setShowCourierModal(false);
            }}
            className="w-full py-3 px-6 bg-[#8919FA] text-white border-none rounded-lg text-[13px] font-semibold cursor-pointer hover:bg-[#7815d9] transition-colors"
          >
            Book with {COURIERS[selectedCourier].name} - {"₹" +
              Math.round((mockRates.find((r) => r.courier === selectedCourier).rate * (parseFloat(chargeableWeight) || 1)) / 5)}
          </button>
        )}
      </Modal>
    </div>
  );
}
