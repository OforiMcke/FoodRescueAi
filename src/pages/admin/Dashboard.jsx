// src/pages/admin/Dashboard.jsx
import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import Forecasting from "./Forecasting.jsx";
import "./Dashboard.css";
import {
  HandCoins,
  Building2,
  TruckElectric,
  HandPlatter,
  TrendingUp,
  PackagePlus,
  CircleX,
  Calendar,
} from "lucide-react";

const STAT_CARDS = [
  {
    label: "Total Donors",
    icon: HandCoins,
    getValue: () => engine.donors.length,
    color: "var(--green-mid)",
    borderLeft: "var(--green-mid)",
    border: "1px solid var(--green-mid)",
  },
  {
    label: "Recipients",
    icon: Building2,
    getValue: () => engine.recipients.length,
    color: "var(--blue)",
    borderLeft: "var(--blue)",
    backgroundColor: "var(--blue-light)",
  },
  {
    label: "Volunteers",
    icon: TruckElectric,
    getValue: () => engine.volunteers.length,
    color: "var(--purple)",
    borderLeft: "var(--purple)",
  },
  {
    label: "Active Donations",
    icon: HandPlatter,
    getValue: () =>
      engine.donations.filter((d) =>
        [
          DonationStatus.CONFIRMED,
          DonationStatus.MATCHED,
          DonationStatus.PICKED_UP,
          DonationStatus.EN_ROUTE,
        ].includes(d.status),
      ).length,
    color: "var(--yellow)",
    borderLeft: "var(--yellow)",
  },
  {
    label: "Predicted",
    icon: TrendingUp,
    getValue: () =>
      engine.getDonationsByStatus(DonationStatus.PREDICTED).length,
    color: "var(--grey-400)",
    borderLeft: "var(--grey-400)",
  },
  {
    label: "Delivered",
    icon: PackagePlus,
    getValue: () =>
      engine.getDonationsByStatus(DonationStatus.DELIVERED).length,
    color: "var(--green-dark)",
    borderLeft: "var(--green-dark)",
  },
  {
    label: "Cancelled",
    icon: CircleX,
    getValue: () =>
      engine.getDonationsByStatus(DonationStatus.CANCELLED).length,
    color: "var(--red)",
    borderLeft: "var(--red)",
  },
  {
    label: "Total Events",
    icon: Calendar,
    getValue: () => engine.getEventLog().length,
    color: "var(--navy)",
    borderLeft: "var(--navy)",
  },
];

export default function Dashboard() {
  return (
    <div>
      <div className="grido">
        {STAT_CARDS.map((card) => {
          const IconComponent = card.icon;
          return (
            <div
              key={card.label}
              className="card"
              style={{
                color: card.color,
              }}
            >
              <div className="cardo">
                {IconComponent && <IconComponent size={24} />}
              </div>
              <div className="val">{card.getValue()}</div>
              <div
                className="text-muted"
                style={{ fontSize: "0.75rem", marginTop: "4px" }}
              >
                {card.label}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginBottom: "32px" }}>
        <Forecasting />
      </div>

      <div className="card">
        <h3 style={{ marginBottom: "12px" }}>Recent Events</h3>
        {engine.getEventLog().length === 0 ? (
          <p className="text-muted" style={{ fontSize: "13px" }}>
            No events yet. Create a donor, recipient, or donation to see
            activity here.
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Type</th>
                <th>Entity</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {engine
                .getEventLog()
                .slice(-8)
                .reverse()
                .map((ev) => (
                  <tr key={ev.id}>
                    <td className="text-mono">{ev.id}</td>
                    <td
                      className="text-mono"
                      style={{ color: "var(--grey-800)" }}
                    >
                      {ev.type}
                    </td>
                    <td className="text-mono">{ev.payload?.entityId || "—"}</td>
                    <td className="text-muted">
                      {ev.timestamp
                        ? ev.timestamp.slice(0, 19).replace("T", " ")
                        : "—"}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
