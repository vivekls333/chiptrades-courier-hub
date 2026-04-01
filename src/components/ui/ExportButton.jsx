export default function ExportButton({ label }) {
  return (
    <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium cursor-pointer inline-flex items-center gap-1.5 text-gray-700 hover:bg-gray-50 transition-colors">
      <span className="text-sm">&darr;</span>
      {label || "Export"}
    </button>
  );
}
