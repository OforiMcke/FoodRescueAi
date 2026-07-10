// src/pages/volunteer/VolunteerHome.jsx
import { useState } from "react";
import Sidebar from "../../components/Sidebar.jsx";
import JobFeed from "./JobFeed.jsx";
import ActiveRoute from "./ActiveRoute.jsx";
import PickupDeliveryFlow from "./PickupDeliveryFlow.jsx";

const TABS = ["Available Jobs", "My Route", "Active Job"];

export default function VolunteerHome({ user }) {
  const [activeTab, setActiveTab] = useState("Available Jobs");
  const [activeJobId, setActiveJobId] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey((k) => k + 1);

  const handleAcceptJob = (donationId) => {
    setActiveJobId(donationId);
    setActiveTab("Active Job");
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 50px)",
        background: "var(--grey-100)",
        marginLeft: "24px",
        padding: "0 200px",
      }}
    >
      <Sidebar tabs={TABS} active={activeTab} onSelect={setActiveTab} />
      <main style={{ padding: "24px", maxWidth: "1000px", margin: "0 auto" }}>
        {activeTab === "Available Jobs" && (
          <JobFeed key={refreshKey} user={user} onAccept={handleAcceptJob} />
        )}
        {activeTab === "My Route" && (
          <ActiveRoute key={refreshKey} user={user} />
        )}
        {activeTab === "Active Job" && (
          <PickupDeliveryFlow
            key={refreshKey}
            user={user}
            donationId={activeJobId}
            onComplete={() => {
              refresh();
              setActiveTab("My Route");
            }}
          />
        )}
      </main>
    </div>
  );
}
