import { useState } from "react";
import { mockNotifications } from "./data/mockData";
import { ACCESSIBLE_PAGES } from "./constants";
import Sidebar from "./components/layout/Sidebar";
import {
  DashboardView,
  OrdersView,
  RateCompareView,
  TrackingView,
  RemittanceView,
  NotifFlowView,
  NotifLogView,
  AnalyticsView,
  StatusMasterView,
  PresetsView,
  AlertsView,
} from "./views";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [role, setRole] = useState("admin");
  const [notifications, setNotifications] = useState(mockNotifications);

  const markRead = (id) =>
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const markAllRead = () =>
    setNotifications(notifications.map((n) => ({ ...n, read: true })));

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    if (!ACCESSIBLE_PAGES[newRole].includes(page)) {
      setPage("dashboard");
    }
  };

  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <DashboardView />;
      case "orders":
        return <OrdersView />;
      case "rates":
        return <RateCompareView />;
      case "tracking":
        return <TrackingView />;
      case "remittance":
        return <RemittanceView />;
      case "notif_flow":
        return <NotifFlowView />;
      case "notif_log":
        return <NotifLogView />;
      case "analytics":
        return <AnalyticsView />;
      case "status_master":
        return <StatusMasterView />;
      case "presets":
        return <PresetsView />;
      case "notifications":
        return (
          <AlertsView
            notifications={notifications}
            onMarkRead={markRead}
            onMarkAllRead={markAllRead}
          />
        );
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        active={page}
        onNav={setPage}
        role={role}
        onRoleChange={handleRoleChange}
        notifications={notifications}
        onToggleNotifications={() => setPage("notifications")}
      />
      <div className="flex-1 overflow-auto px-8 py-7">{renderPage()}</div>
    </div>
  );
}
