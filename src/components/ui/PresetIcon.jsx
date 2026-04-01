export default function PresetIcon({ label, size = 32, selected }) {
  return (
    <div
      className="flex items-center justify-center font-extrabold shrink-0 -tracking-tight"
      style={{
        width: size,
        height: size,
        borderRadius: 6,
        background: selected ? "#8919FA15" : "#F3F4F6",
        border: selected ? "1.5px solid #8919FA" : "1.5px solid #E5E7EB",
        fontSize: size * 0.35,
        color: selected ? "#8919FA" : "#9CA3AF",
      }}
    >
      {label}
    </div>
  );
}
