import { useState } from "react";
import Dashboard from "./Dashboard";
import Donations from "./Donations";
import Donors from "./Donors";
import Recipients from "./Recipients";
import Volunteers from "./Volunteers";
import EventLog from "./EventLog";

import SmartMatching from "./SmartMatching";
import DriverConsole from "./DriverConsole";
import LearningLoop from "./LearningLoop";
import "./admin.css";
import Sidebar from "../../components/Sidebar";

export default function DashboardTabs() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return <Dashboard />;
      case "Donations":
        return <Donations />;
      case "Donors":
        return <Donors />;
      case "Recipients":
        return <Recipients />;
      case "Volunteers":
        return <Volunteers />;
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

  const tabsList = [
    "Dashboard",
    "Donations",
    "Matching",
    "Driver",
    "Learning",
    "Donors",
    "Recipients",
    "Volunteers",
    "Events",
  ];

  return (
    <div
      className="app-admin-layout"
      style={{ display: "flex", width: "100%" }}
    >
      <Sidebar
        tabs={tabsList}
        active={activeTab}
        onSelect={(tabName) => setActiveTab(tabName)}
      />

      <main className="admn-content-view" style={{ flex: 1 }}>
        {renderContent()}
      </main>
    </div>
  );
}
