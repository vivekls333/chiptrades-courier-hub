import { useState } from "react";
import { mockRates } from "../data/mockData";
import { COURIERS } from "../constants";
import { CourierLogo, Badge, ExportButton } from "../components/ui";

export default function RateCompareView() {
  const [origin, setOrigin] = useState("Mumbai");
  const [dest, setDest] = useState("Delhi");
  const [weight, setWeight] = useState("5");
  const [length, setLength] = useState("40");
  const [wd, setWd] = useState("30");
  const [height, setHeight] = useState("25");
  const [fetched, setFetched] = useState(false);

  const vol = length && wd && height ? ((length * wd * height) / 5000).toFixed(1) : 0;
  const chargeable = Math.max(parseFloat(weight) || 0, parseFloat(vol) || 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Rate comparison</h1>
          <p className="text-[13px] text-gray-400 mt-1">Compare rates across all courier partners</p>
        </div>
        {fetched && <ExportButton label="Export" />}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <div className="grid grid-cols-2 gap-3.5 mb-3.5">
          {[
            {
              l: "Origin",
              v: origin,
              s: setOrigin,
              o: ["Mumbai", "Delhi", "Bangalore", "Pune", "Hyderabad"],
            },
            {
              l: "Destination",
              v: dest,
              s: setDest,
              o: ["Delhi", "Mumbai", "Chennai", "Kolkata", "Jaipur"],
            },
          ].map((f) => (
            <div key={f.l}>
              <label className="text-[11px] font-semibold text-gray-500 block mb-1.5 uppercase tracking-wide">
                {f.l}
              </label>
              <select
                value={f.v}
                onChange={(e) => {
                  f.s(e.target.value);
                  setFetched(false);
                }}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-[13px] bg-white text-gray-900 cursor-pointer focus:outline-none focus:border-[#8919FA]"
              >
                {f.o.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-[1fr_1fr_1fr_1fr_auto] gap-3.5 items-end">
          {[
            { l: "Length (cm)", v: length, s: setLength },
            { l: "Width (cm)", v: wd, s: setWd },
            { l: "Height (cm)", v: height, s: setHeight },
            { l: "Weight (kg)", v: weight, s: setWeight },
          ].map((f) => (
            <div key={f.l}>
              <label className="text-[11px] font-semibold text-gray-500 block mb-1.5 uppercase tracking-wide">
                {f.l}
              </label>
              <input
                type="number"
                value={f.v}
                onChange={(e) => {
                  f.s(e.target.value);
                  setFetched(false);
                }}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-[13px] focus:outline-none focus:border-[#8919FA]"
              />
            </div>
          ))}
          <button
            onClick={() => setFetched(true)}
            className="px-6 py-2.5 bg-[#8919FA] text-white border-none rounded-lg text-[13px] font-semibold cursor-pointer h-[42px] hover:bg-[#7815d9] transition-colors"
          >
            Compare
          </button>
        </div>

        {chargeable > 0 && (
          <div className="mt-2.5 text-xs text-gray-400">
            Volumetric: {vol} kg | Chargeable:{" "}
            <strong className="text-[#8919FA]">{chargeable.toFixed(1)} kg</strong>
          </div>
        )}
      </div>

      {fetched && (
        <div className="grid gap-2.5">
          {[...mockRates]
            .sort((a, b) => a.rate - b.rate)
            .map((r, i) => {
              const sr = Math.round((r.rate * chargeable) / 5);
              return (
                <div
                  key={r.courier}
                  className={`bg-white rounded-xl p-4 flex items-center justify-between ${
                    i === 0 ? "border-2 border-green-500" : "border border-gray-200"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <CourierLogo courier={r.courier} size={40} />
                    <div>
                      <div className="text-[15px] font-semibold text-gray-900">{COURIERS[r.courier].name}</div>
                      <div className="text-xs text-gray-400">
                        ETA: {r.eta} | {r.rating}*
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {i === 0 && (
                      <Badge bg="#D1FAE5" color="#065F46">
                        Best value
                      </Badge>
                    )}
                    <div className="text-right">
                      <div className="text-[22px] font-bold text-gray-900">{"₹" + sr}</div>
                      <div className="text-[11px] text-gray-400">{"₹" + (sr / chargeable).toFixed(0)}/kg</div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}
