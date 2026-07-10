// components/Sidebar.jsx
import logo from "../../src/logo.png";
import "./Sidebar.css";
import {
  LayoutDashboard,
  HeartHandshake,
  TruckIcon,
  Coins,
  CalendarDays,
  PackagePlus,
  ZapIcon,
  ScrollTextIcon,
  SwatchBook,
  Sheet,
  UserRoundPlus,
  Route,
  HatGlasses,
  Shuffle,
  Truck,
  TrendingUp,
  UserRoundArrowLeft,
} from "lucide-react";

const ICON_MAP = {
  Dashboard: LayoutDashboard,
  Donors: HeartHandshake,
  Recipients: UserRoundArrowLeft,
  Volunteers: TruckIcon,
  Donations: Coins,
  Events: CalendarDays,
  "Log Surplus": ScrollTextIcon,
  "My Donations": PackagePlus,
  Impact: ZapIcon,
  "Incoming Matches": SwatchBook,
  "Receipt History": Sheet,
  "Available Jobs": UserRoundPlus,
  "My Route": Route,
  "Active Job": HatGlasses,
  "Active Delivery": TruckIcon,

  Matching: Shuffle,
  Driver: Truck,
  Learning: TrendingUp,
};

export default function Sidebar({ tabs, active, onSelect }) {
  return (
    <aside className="aside">
      <div className="div-div">
        <img
          src={logo}
          alt="Logo"
          style={{
            width: "150px",
            objectFit: "contain",
          }}
        />
      </div>

      <nav
        style={{
          flex: 1,
          padding: "35px 0",
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
        }}
      >
        {tabs.map((tab) => {
          const Icon = ICON_MAP[tab] || LayoutDashboard;
          const isActive = active === tab;

          return (
            <button
              key={tab}
              onClick={() => onSelect(tab)}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--green-mid)";
                e.currentTarget.style.color = "#ffffff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = isActive
                  ? "var(--green-mid)"
                  : "none";
                e.currentTarget.style.color = isActive
                  ? "#ffffff"
                  : "var(--grey-800)";
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                width: "100%",
                padding: "14px 24px",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontSize: "13px",
                background: isActive ? "var(--green-mid)" : "none",
                color: isActive ? "#ffffff" : "var(--grey-800)",
                fontWeight: isActive ? "700" : "400",
                transition: "background-color 0.15s, color 0.15s",
              }}
            >
              <Icon size={18} />
              <span>{tab}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
