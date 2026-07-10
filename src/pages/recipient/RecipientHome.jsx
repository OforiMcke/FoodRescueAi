import { useState } from "react";
import Sidebar from "../../components/Sidebar.jsx";
import MatchFeed from "./MatchFeed.jsx";
import DeliveryTracking from "./DeliveryTracking.jsx";
import ReceiptHistory from "./ReceiptHistory.jsx";

const TABS = ["Incoming Matches", "Active Delivery", "Receipt History"];

export default function RecipientHome({ user }) {
  const [activeTab, setActiveTab] = useState("Incoming Matches");
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey((k) => k + 1);

  const renderTab = () => {
    switch (activeTab) {
      case "Incoming Matches":
        return <MatchFeed key={refreshKey} user={user} onRespond={refresh} />;
      case "Active Delivery":
        return <DeliveryTracking key={refreshKey} user={user} />;
      case "Receipt History":
        return <ReceiptHistory key={refreshKey} user={user} />;
      default:
        return <MatchFeed user={user} onRespond={refresh} />;
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 50px)",
        background: "var(--grey-100)",
        zIndex: 10,
        padding: "0px 220px",
        position: "static",
        top: 0,
      }}
    >
      <Sidebar tabs={TABS} active={activeTab} onSelect={setActiveTab} />
      <main style={{ padding: "24px", maxWidth: "1000px", margin: "0 auto" }}>
        {renderTab()}
      </main>
    </div>
  );
}
