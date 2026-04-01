import { useState } from "react";
import { WA_FLOW_STEPS } from "../constants";
import { Badge } from "../components/ui";

export default function NotifFlowView() {
  const [activeStep, setActiveStep] = useState(null);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">WhatsApp Notification Flow</h1>
        <p className="text-[13px] text-gray-400 mt-1">Custom notification pipeline - Interakt / Twilio</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl px-5 py-5 mb-5">
        <div className="flex items-center gap-2.5 mb-3.5">
          <div className="w-7 h-7 rounded-lg bg-[#25D36618] text-[#25D366] flex items-center justify-center text-sm font-bold">
            W
          </div>
          <div className="text-sm font-semibold text-gray-900">WhatsApp Business API Channel</div>
          <Badge bg="#D1FAE5" color="#065F46" small>
            Active
          </Badge>
        </div>
        <div className="text-xs text-gray-500 leading-relaxed">
          {WA_FLOW_STEPS.length} automated messages | Utility:{" "}
          {WA_FLOW_STEPS.filter((s) => s.category === "utility").length} | Marketing:{" "}
          {WA_FLOW_STEPS.filter((s) => s.category === "marketing").length} | Provider: Interakt / Twilio
        </div>
      </div>

      <div className="grid gap-1.5">
        {WA_FLOW_STEPS.map((step, i) => (
          <div
            key={step.id}
            onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
            className={`bg-white rounded-xl px-5 py-4 cursor-pointer transition-all ${
              activeStep === step.id ? "border-2 border-[#25D366]" : "border border-gray-200"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: step.category === "marketing" ? "#8224e318" : "#25D36618",
                    color: step.category === "marketing" ? "#8224e3" : "#25D366",
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-gray-900">{step.label}</div>
                  <div className="text-[11px] text-gray-400">{step.delay}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  bg={step.category === "marketing" ? "#E0E7FF" : "#D1FAE5"}
                  color={step.category === "marketing" ? "#3730A3" : "#065F46"}
                  small
                >
                  {step.category}
                </Badge>
                <span
                  className="text-sm text-gray-300 transition-transform duration-200 inline-block"
                  style={{ transform: activeStep === step.id ? "rotate(180deg)" : "rotate(0deg)" }}
                >
                  &or;
                </span>
              </div>
            </div>

            {activeStep === step.id && (
              <div className="mt-3.5 pt-3.5 border-t border-gray-100 grid grid-cols-2 gap-2.5 text-xs">
                <div>
                  <span className="text-gray-400">Template:</span>{" "}
                  <span className="font-mono text-gray-900 font-medium">{step.template}</span>
                </div>
                <div>
                  <span className="text-gray-400">Trigger:</span>{" "}
                  <span className="text-gray-900">{step.trigger}</span>
                </div>
                <div>
                  <span className="text-gray-400">Channel:</span>{" "}
                  <span className="text-[#25D366] font-semibold">WhatsApp</span>
                </div>
                <div>
                  <span className="text-gray-400">Timing:</span>{" "}
                  <span className="text-gray-900">{step.delay}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
