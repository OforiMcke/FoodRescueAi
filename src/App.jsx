import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Donors from "./pages/admin/Donors.jsx";
import Recipients from "./pages/admin/Recipients.jsx";
import Volunteers from "./pages/admin/Volunteers.jsx";
import Donations from "./pages/admin/Donations.jsx";
import EventLog from "./pages/admin/EventLog.jsx";
import DriverConsole from "./pages/admin/DriverConsole";
import LearningLoop from "./pages/admin/LearningLoop";
import SmartMatching from "./pages/admin/SmartMatching";

const TABS = [
  "Dashboard",
  "Donors",
  "Recipients",
  "Volunteers",
  "Donations",
  "Matching",
  "Driver",
  "Learning",
  "Events",
];

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const renderTab = () => {
    switch (activeTab) {
      case "Dashboard":
        return <Dashboard />;
      case "Donors":
        return <Donors />;
      case "Recipients":
        return <Recipients />;
      case "Volunteers":
        return <Volunteers />;
      case "Donations":
        return <Donations />;
      case "Events":
        return <EventLog />;

      case "Matching":
        return <SmartMatching />;
      case "Driver":
        return <DriverConsole />;
      case "Learning":
        return <LearningLoop />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 60px)" }}>
      <Sidebar tabs={TABS} active={activeTab} onSelect={setActiveTab} />

      <main
        style={{
          marginLeft: "240px",
          flex: 1,
          padding: "28px",
          background: "var(--grey-50, #f9fafb)",
          minHeight: "100%",
        }}
      >
        {renderTab()}
      </main>
    </div>
  );
}
