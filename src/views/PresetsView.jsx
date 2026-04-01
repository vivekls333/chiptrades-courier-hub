import { useState } from "react";
import { PACKAGE_PRESETS } from "../constants";
import { PresetIcon, Modal } from "../components/ui";

export default function PresetsView() {
  const [presets, setPresets] = useState(PACKAGE_PRESETS);
  const [showAdd, setShowAdd] = useState(false);
  const [newPreset, setNewPreset] = useState({ name: "", l: "", w: "", h: "", icon: "BX" });

  const addPreset = () => {
    if (newPreset.name && newPreset.l && newPreset.w && newPreset.h) {
      setPresets([
        ...presets,
        {
          ...newPreset,
          id: "c_" + Date.now(),
          l: Number(newPreset.l),
          w: Number(newPreset.w),
          h: Number(newPreset.h),
        },
      ]);
      setNewPreset({ name: "", l: "", w: "", h: "", icon: "BX" });
      setShowAdd(false);
    }
  };

  const deletePreset = (id) => setPresets(presets.filter((p) => p.id !== id));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Package presets</h1>
          <p className="text-[13px] text-gray-400 mt-1">Save common package sizes as templates</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="px-5 py-2.5 bg-[#8919FA] text-white border-none rounded-lg text-[13px] font-semibold cursor-pointer hover:bg-[#7815d9] transition-colors"
        >
          + Add preset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3.5">
        {presets.map((p) => (
          <div key={p.id} className="bg-white border border-gray-200 rounded-xl p-5 relative">
            <button
              onClick={() => deletePreset(p.id)}
              className="absolute top-3 right-3 w-6 h-6 rounded-md border border-gray-100 bg-white cursor-pointer text-xs text-gray-400 flex items-center justify-center hover:bg-gray-50"
            >
              &times;
            </button>
            <PresetIcon label={p.icon} size={40} />
            <div className="text-[15px] font-semibold text-gray-900 mb-1 mt-2.5">{p.name}</div>
            <div className="text-[13px] text-gray-500 mb-2.5">
              {p.l} x {p.w} x {p.h} cm
            </div>
            <div className="flex gap-3">
              <div className="px-2.5 py-1.5 rounded-md bg-gray-50 text-[11px] text-gray-500">
                Wt: <strong className="text-gray-900">{((p.l * p.w * p.h) / 5000).toFixed(1)} kg</strong>
              </div>
              <div className="px-2.5 py-1.5 rounded-md bg-gray-50 text-[11px] text-gray-500">
                Vol: <strong className="text-gray-900">{((p.l * p.w * p.h) / 1000).toFixed(1)} L</strong>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add package preset" width={420}>
        <div className="grid gap-3.5">
          <div>
            <label className="text-[11px] font-semibold text-gray-500 block mb-1.5 uppercase tracking-wide">
              Preset name
            </label>
            <input
              value={newPreset.name}
              onChange={(e) => setNewPreset({ ...newPreset, name: e.target.value })}
              placeholder="e.g. Laptop Box"
              className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-[13px] focus:outline-none focus:border-[#8919FA]"
            />
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Length", key: "l" },
              { label: "Width", key: "w" },
              { label: "Height", key: "h" },
            ].map((f) => (
              <div key={f.key}>
                <label className="text-[11px] font-semibold text-gray-500 block mb-1.5 uppercase tracking-wide">
                  {f.label} (cm)
                </label>
                <input
                  type="number"
                  value={newPreset[f.key]}
                  onChange={(e) => setNewPreset({ ...newPreset, [f.key]: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-[13px] focus:outline-none focus:border-[#8919FA]"
                />
              </div>
            ))}
          </div>
          <div>
            <label className="text-[11px] font-semibold text-gray-500 block mb-1.5 uppercase tracking-wide">
              Short Label (2 chars)
            </label>
            <div className="flex gap-1.5">
              {["S", "M", "L", "XL", "KB", "MN", "BK", "LP", "HD"].map((lbl) => (
                <button
                  key={lbl}
                  onClick={() => setNewPreset({ ...newPreset, icon: lbl })}
                  className={`w-9 h-9 rounded-lg cursor-pointer text-xs font-bold flex items-center justify-center transition-all ${
                    newPreset.icon === lbl
                      ? "border-2 border-[#8919FA] bg-[#F3E8FF] text-[#8919FA]"
                      : "border border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={addPreset}
            className="py-3 bg-[#8919FA] text-white border-none rounded-lg text-[13px] font-semibold cursor-pointer mt-1 hover:bg-[#7815d9] transition-colors"
          >
            Save preset
          </button>
        </div>
      </Modal>
    </div>
  );
}
