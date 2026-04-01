export default function HealthScore({ score, showLabel }) {
  const color = score >= 80 ? "#3caf02" : score >= 60 ? "#F59E0B" : "#b20000";
  const label = score >= 80 ? "Healthy" : score >= 60 ? "Moderate" : "At Risk";

  return (
    <div className="flex items-center gap-1.5">
      <div className="w-10 h-1.5 rounded bg-gray-200 overflow-hidden">
        <div
          className="h-full rounded transition-all duration-500"
          style={{ width: `${score}%`, background: color }}
        />
      </div>
      <span className="text-xs font-semibold" style={{ color }}>
        {score}
      </span>
      {showLabel && (
        <span className="text-[10px] text-gray-400">({label})</span>
      )}
    </div>
  );
}
