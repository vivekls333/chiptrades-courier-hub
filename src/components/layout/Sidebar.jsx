import { ROLES } from "../../constants";

const allNavItems = [
  { id: "dashboard", icon: "\u25EB", label: "Dashboard", roles: ["admin", "warehouse", "accounts"] },
  { id: "orders", icon: "\u2630", label: "Orders", roles: ["admin", "warehouse"] },
  { id: "rates", icon: "\u21C5", label: "Rate Compare", roles: ["admin", "warehouse"] },
  { id: "tracking", icon: "\u25CE", label: "Tracking", roles: ["admin", "warehouse"] },
  { id: "remittance", icon: "\u20B9", label: "Remittance", roles: ["admin", "accounts"] },
  { id: "notif_flow", icon: "\u2197", label: "Notif. Flow", roles: ["admin"] },
  { id: "notif_log", icon: "\u2709", label: "Notif. Log", roles: ["admin"] },
  { id: "analytics", icon: "\u25E7", label: "Analytics", roles: ["admin", "accounts"] },
  { id: "status_master", icon: "\u21D4", label: "Status Master", roles: ["admin"] },
  { id: "presets", icon: "\u229E", label: "Pkg Presets", roles: ["admin", "warehouse"] },
];

export default function Sidebar({ active, onNav, role, onRoleChange, notifications, onToggleNotifications }) {
  const unreadCount = notifications.filter((n) => !n.read).length;
  const navItems = allNavItems.filter((item) => item.roles.includes(role));

  return (
    <div className="w-[220px] bg-[#0a0a0a] flex flex-col h-full shrink-0">
      {/* Logo */}
      <div className="px-5 pt-5 pb-4 border-b border-[#222]">
        <div className="flex items-center gap-2.5">
          <div className="w-[34px] h-[34px] rounded-lg bg-[#8919FA] flex items-center justify-center text-[15px] font-extrabold text-white">
            CT
          </div>
          <div>
            <div className="text-[15px] font-bold text-white -tracking-tight">ChipTrades</div>
            <div className="text-[10px] text-[#666] font-medium tracking-wide uppercase">Courier Hub</div>
          </div>
        </div>
      </div>

      {/* Alerts Button */}
      <div className="px-3.5 pt-3 pb-1">
        <button
          onClick={onToggleNotifications}
          className={`flex items-center justify-between w-full px-3 py-2.5 border-none rounded-lg cursor-pointer text-[13px] font-medium text-left transition-all ${
            active === "notifications"
              ? "bg-[#8919FA20] text-[#8919FA]"
              : "bg-[#141414] text-[#aaa] hover:bg-[#1a1a1a]"
          }`}
        >
          <span className="flex items-center gap-2">
            <span className="text-base">&#128276;</span> Alerts
          </span>
          {unreadCount > 0 && (
            <span className="bg-[#8919FA] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="px-2.5 py-1 flex-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNav(item.id)}
            className={`flex items-center gap-2.5 w-full px-3 py-2.5 border-none rounded-lg cursor-pointer mb-0.5 text-[13px] text-left transition-all ${
              active === item.id
                ? "bg-[#8919FA20] text-[#8919FA] font-semibold"
                : "bg-transparent text-[#888] font-normal hover:bg-[#141414]"
            }`}
          >
            <span className="text-[15px] w-5 text-center">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Role Switcher */}
      <div className="px-3.5 py-3 border-t border-[#222]">
        <div className="text-[10px] text-[#555] uppercase tracking-wider mb-2 px-1.5">Role</div>
        <div className="flex gap-1">
          {Object.entries(ROLES).map(([key, r]) => (
            <button
              key={key}
              onClick={() => onRoleChange(key)}
              className={`flex-1 py-1.5 border-none rounded-md cursor-pointer text-[10px] font-semibold tracking-wide uppercase transition-all ${
                role === key
                  ? "bg-[#8919FA] text-white"
                  : "bg-[#141414] text-[#666] hover:bg-[#1a1a1a]"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* User */}
      <div className="px-5 py-4 border-t border-[#222]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#222] flex items-center justify-center text-[11px] font-semibold text-[#aaa]">
            AD
          </div>
          <div>
            <div className="text-xs font-medium text-[#ccc]">{ROLES[role].label}</div>
            <div className="text-[10px] text-[#555]">admin@chiptrades.in</div>
          </div>
        </div>
      </div>
    </div>
  );
}
