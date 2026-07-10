import { useState } from "react";
import Sidebar from "../../components/Sidebar.jsx";
import SurplusForm from "./SurplusForm.jsx";
import DonationHistory from "./DonationHistory.jsx";
import DonorStats from "./DonorStats.jsx";

const TABS = ["Log Surplus", "My Donations", "Impact"];

export default function DonorHome({ user }) {
  const [activeTab, setActiveTab] = useState("Log Surplus");
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey((k) => k + 1);

  const renderTab = () => {
    switch (activeTab) {
      case "Log Surplus":
        return (
          <SurplusForm
            user={user}
            onLogged={() => {
              refresh();
              setActiveTab("My Donations");
            }}
          />
        );
      case "My Donations":
        return <DonationHistory key={refreshKey} user={user} />;
      case "Impact":
        return <DonorStats user={user} />;
      default:
        return <SurplusForm user={user} onLogged={refresh} />;
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 50px)",
        background: "var(--grey-100)",
        marginLeft: "54px",
        position: "static",
        top: 0,
        zIndex: 10,
        padding: "0px 200px",
      }}
    >
      <Sidebar tabs={TABS} active={activeTab} onSelect={setActiveTab} />
      <main style={{ maxWidth: "1000px", margin: "0 auto" }}>
        {renderTab()}
      </main>
    </div>
  );
}
