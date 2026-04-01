import { useState } from "react";
import { COURIERS, SYSTEM_STATUSES, DEFAULT_STATUS_MAP } from "../constants";
import { CourierLogo, StatusBadge, Badge, Modal } from "../components/ui";

export default function StatusMasterView() {
  const [statusMap, setStatusMap] = useState(DEFAULT_STATUS_MAP);
  const [activeCourier, setActiveCourier] = useState("xpressbees");
  const [showAdd, setShowAdd] = useState(false);
  const [newEntry, setNewEntry] = useState({ courierStatus: "", systemStatus: "pending" });

  const updateMapping = (key, idx, val) => {
    const u = { ...statusMap };
    u[key] = [...u[key]];
    u[key][idx] = { ...u[key][idx], systemStatus: val };
    setStatusMap(u);
  };

  const toggleActive = (key, idx) => {
    const u = { ...statusMap };
    u[key] = [...u[key]];
    u[key][idx] = { ...u[key][idx], active: !u[key][idx].active };
    setStatusMap(u);
  };

  const deleteMapping = (idx) => {
    const u = { ...statusMap };
    u[activeCourier] = u[activeCourier].filter((_, i) => i !== idx);
    setStatusMap(u);
  };

  const addMapping = () => {
    if (newEntry.courierStatus.trim()) {
      const u = { ...statusMap };
      u[activeCourier] = [...u[activeCourier], { ...newEntry, active: true }];
      setStatusMap(u);
      setNewEntry({ courierStatus: "", systemStatus: "pending" });
      setShowAdd(false);
    }
  };

  const currentMap = statusMap[activeCourier] || [];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Status Master</h1>
        <p className="text-[13px] text-gray-400 mt-1">Map courier partner statuses to your unified system statuses</p>
      </div>

      {/* Info Box */}
      <div className="bg-purple-50 border border-purple-300 rounded-xl px-5 py-4 mb-5">
        <div className="text-[13px] font-semibold text-amber-700 mb-1.5">How Status Mapping Works</div>
        <div className="text-xs text-stone-500 leading-relaxed">
          Each courier uses different status labels (e.g. Delhivery says "Manifested", XpressBees says "Shipment
          Booked"). This master maps every courier status to your unified system status. When a courier webhook
          fires, the system resolves it here to update the order consistently.
        </div>
      </div>

      {/* Courier Tabs */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {Object.entries(COURIERS).map(([key, c]) => (
          <button
            key={key}
            onClick={() => setActiveCourier(key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg cursor-pointer text-[13px] transition-all ${
              activeCourier === key
                ? "border-2 font-semibold"
                : "border border-gray-200 bg-white font-normal text-gray-500 hover:bg-gray-50"
            }`}
            style={{
              borderColor: activeCourier === key ? c.color : undefined,
              background: activeCourier === key ? c.color + "08" : undefined,
              color: activeCourier === key ? c.color : undefined,
            }}
          >
            <CourierLogo courier={key} size={24} />
            {c.name}
            <span className="text-[11px] text-gray-400 font-normal">({(statusMap[key] || []).length})</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-4">
        <table className="w-full border-collapse text-[13px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                Courier Status
              </th>
              <th className="px-4 py-3 text-center text-[11px] font-semibold text-gray-500 w-10">&rarr;</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                System Status
              </th>
              <th className="px-4 py-3 text-center text-[11px] font-semibold text-gray-500 uppercase tracking-wide w-20">
                Active
              </th>
              <th className="px-4 py-3 w-12"></th>
            </tr>
          </thead>
          <tbody>
            {currentMap.map((entry, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-100"
                style={{ opacity: entry.active ? 1 : 0.45 }}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <CourierLogo courier={activeCourier} size={22} />
                    <span className="font-medium text-gray-900 font-mono text-xs">{entry.courierStatus}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-center text-gray-300 text-base">&rarr;</td>
                <td className="px-4 py-3">
                  <select
                    value={entry.systemStatus}
                    onChange={(e) => updateMapping(activeCourier, idx, e.target.value)}
                    className="px-2.5 py-1.5 border border-gray-200 rounded-md text-xs bg-white text-gray-900 cursor-pointer focus:outline-none focus:border-[#8919FA]"
                  >
                    {Object.entries(SYSTEM_STATUSES).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => toggleActive(activeCourier, idx)}
                    className="w-9 h-5 rounded-full border-none cursor-pointer relative transition-colors"
                    style={{ background: entry.active ? "#3caf02" : "#D1D5DB" }}
                  >
                    <div
                      className="w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all shadow-sm"
                      style={{ left: entry.active ? 20 : 2 }}
                    />
                  </button>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => deleteMapping(idx)}
                    className="w-6 h-6 rounded-md border border-gray-100 bg-white cursor-pointer text-[11px] text-gray-400 flex items-center justify-center hover:bg-gray-50"
                  >
                    &times;
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={() => setShowAdd(true)}
        className="px-5 py-2.5 bg-[#8919FA] text-white border-none rounded-lg text-[13px] font-semibold cursor-pointer hover:bg-[#7815d9] transition-colors"
      >
        + Add mapping for {COURIERS[activeCourier].name}
      </button>

      {/* Add Modal */}
      <Modal
        open={showAdd}
        onClose={() => setShowAdd(false)}
        title={`Add Status Mapping - ${COURIERS[activeCourier].name}`}
        width={440}
      >
        <div className="grid gap-3.5">
          <div>
            <label className="text-[11px] font-semibold text-gray-500 block mb-1.5 uppercase tracking-wide">
              Courier Status (exact API text)
            </label>
            <input
              value={newEntry.courierStatus}
              onChange={(e) => setNewEntry({ ...newEntry, courierStatus: e.target.value })}
              placeholder="e.g. Shipment Booked"
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-[13px] focus:outline-none focus:border-[#8919FA]"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-gray-500 block mb-1.5 uppercase tracking-wide">
              Maps to System Status
            </label>
            <select
              value={newEntry.systemStatus}
              onChange={(e) => setNewEntry({ ...newEntry, systemStatus: e.target.value })}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-[13px] bg-white focus:outline-none focus:border-[#8919FA]"
            >
              {Object.entries(SYSTEM_STATUSES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2 py-2.5 border-t border-gray-100 items-center">
            <span className="flex-1 text-xs text-gray-400">Preview:</span>
            <Badge bg="#F3F4F6" color="#6B7280">
              {newEntry.courierStatus || "..."}
            </Badge>
            <span className="text-gray-300">&rarr;</span>
            <StatusBadge status={newEntry.systemStatus} />
          </div>
          <button
            onClick={addMapping}
            className="py-3 bg-[#8919FA] text-white border-none rounded-lg text-[13px] font-semibold cursor-pointer hover:bg-[#7815d9] transition-colors"
          >
            Save mapping
          </button>
        </div>
      </Modal>
    </div>
  );
}
