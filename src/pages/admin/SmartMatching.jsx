import { useState } from "react";
import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import StatusBadge from "../../components/StatusBadge.jsx";

export default function SmartMatching() {
  const [activeDonations, setActiveDonations] = useState(() =>
    engine.donations.filter(
      (d) =>
        d.status !== DonationStatus.DELIVERED &&
        d.status !== DonationStatus.CANCELLED,
    ),
  );

  return (
    <div className="module-stack" style={{ animation: "fadeIn 0.2s ease-out" }}>
      <div>
        <h2>Smart Routing & Dispatch</h2>
        <p
          className="text-muted"
          style={{ fontSize: "13px", marginTop: "4px" }}
        >
          Automated rule matching tracking real-time status, vehicle routing
          capacity metrics, and safety rules.
        </p>
      </div>

      <div className="card">
        <h3>Automated Pipeline Activity</h3>
        <div style={{ overflowX: "auto", marginTop: "12px" }}>
          <table>
            <thead>
              <tr>
                <th>Items</th>
                <th>Status</th>
                <th>Assigned Target</th>
                <th>Logistics Profile</th>
                <th>Optimization Rule</th>
              </tr>
            </thead>
            <tbody>
              {activeDonations.map((d) => {
                const recipient = engine.recipients.find(
                  (r) => r.id === d.recipientId,
                );
                const volunteer = engine.volunteers.find(
                  (v) => v.id === d.volunteerId,
                );

                return (
                  <tr key={d.id}>
                    <td className="item-name-cell">
                      {d.items} <br />
                      <span
                        className="text-mono text-muted"
                        style={{ fontSize: "11px" }}
                      >
                        {d.id}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={d.status} />
                    </td>
                    <td>
                      {recipient ? (
                        <div>
                          <strong style={{ fontSize: "13px" }}>
                            {recipient.name}
                          </strong>
                          <div
                            style={{
                              display: "flex",
                              gap: "4px",
                              marginTop: "2px",
                            }}
                          >
                            {recipient.dietaryRestrictions?.map((r) => (
                              <span
                                key={r}
                                style={{
                                  fontSize: "10px",
                                  padding: "1px 6px",
                                  background: "var(--blue-light, #dbeafe)",
                                  color: "var(--blue-dark, #1e40af)",
                                  borderRadius: "4px",
                                }}
                              >
                                {r}
                              </span>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <span
                          className="text-muted"
                          style={{ fontSize: "12px" }}
                        >
                          ⏳ Scanning Matches...
                        </span>
                      )}
                    </td>
                    <td>
                      {volunteer ? (
                        <span style={{ fontSize: "13px" }}>
                          🚴 {volunteer.name}
                        </span>
                      ) : (
                        <span
                          className="text-muted"
                          style={{ fontSize: "12px" }}
                        >
                          Calculating dispatch...
                        </span>
                      )}
                    </td>
                    <td>
                      <span
                        className="text-mono"
                        style={{ fontSize: "11px", color: "var(--green-dark)" }}
                      >
                        {recipient
                          ? " Constraint Fit Check"
                          : "⚡ Ranking Distance Matrix"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
