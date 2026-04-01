const NOTIF_ICONS = {
  rto: "\u26A0",
  high_value: "\u25C6",
  delivery_fail: "\u2717",
  remittance: "\u20B9",
  delivered: "\u2713",
};

const NOTIF_COLORS = {
  rto: "#b20000",
  high_value: "#8224e3",
  delivery_fail: "#EF4444",
  remittance: "#F59E0B",
  delivered: "#3caf02",
};

export default function AlertsView({ notifications, onMarkRead, onMarkAllRead }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 m-0 -tracking-tight">Alerts</h1>
          <p className="text-[13px] text-gray-400 mt-1">
            System alerts for RTO, failed deliveries & remittance
          </p>
        </div>
        <button
          onClick={onMarkAllRead}
          className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium cursor-pointer text-gray-500 hover:bg-gray-50 transition-colors"
        >
          Mark all read
        </button>
      </div>

      <div className="grid gap-2">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => onMarkRead(n.id)}
            className={`flex gap-3.5 p-4 rounded-xl cursor-pointer transition-all ${
              n.read ? "bg-white border border-gray-200" : "bg-purple-50 border border-purple-300"
            }`}
          >
            <div
              className="w-9 h-9 rounded-lg shrink-0 flex items-center justify-center text-base font-bold"
              style={{
                background: (NOTIF_COLORS[n.type] || "#6B7280") + "14",
                color: NOTIF_COLORS[n.type] || "#6B7280",
              }}
            >
              {NOTIF_ICONS[n.type] || "\u2022"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-[13px] font-semibold text-gray-900">{n.title}</span>
                <span className="text-[11px] text-gray-400 shrink-0">{n.time}</span>
              </div>
              <div className="text-xs text-gray-500 leading-relaxed">{n.message}</div>
            </div>
            {!n.read && <div className="w-2 h-2 rounded-full bg-[#8919FA] shrink-0 mt-1" />}
          </div>
        ))}
      </div>
    </div>
  );
}
