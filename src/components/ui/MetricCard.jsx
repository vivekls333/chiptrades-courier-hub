export default function MetricCard({ label, value, sub, accent }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-5 py-4 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 w-[3px] h-full"
        style={{ background: accent || "#8919FA" }}
      />
      <div className="text-xs text-gray-500 font-medium mb-1.5 uppercase tracking-wider">
        {label}
      </div>
      <div className="text-2xl font-bold text-gray-900 leading-tight">
        {value}
      </div>
      {sub && (
        <div className="text-xs text-gray-400 mt-1">{sub}</div>
      )}
    </div>
  );
}
