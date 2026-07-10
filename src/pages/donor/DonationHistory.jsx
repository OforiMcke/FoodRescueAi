// src/pages/donor/DonationHistory.jsx

import engine from "../../core/engine.js";
import { downloadCompliance } from "../../core/complianceEngine.js";
import StatusBadge from "../../components/StatusBadge.jsx";

export default function DonationHistory({ user }) {
  const donor =
    engine.donors.find((d) => d.contactEmail === user.email) ??
    engine.donors[0];

  const donations = donor ? engine.getDonationsByDonor(donor.id) : [];

  const sorted = [...donations].reverse();

  return (
    <div>
      <h2>My Donations</h2>
      <p
        className="text-muted"
        style={{ marginBottom: "20px", fontSize: "13px" }}
      >
        Track the status of every surplus item you have logged.
      </p>

      <div className="card">
        {sorted.length === 0 ? (
          <div className="empty-state">
            No donations yet. Use "Log Surplus" to submit your first item.
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Items</th>
                  <th>Weight</th>
                  <th>Status</th>
                  <th>Submitted</th>
                  <th>Expires</th>
                  <th>Compliance</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((d) => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 500 }}>{d.items}</td>
                    <td className="text-muted">
                      {d.weightKg ? `${d.weightKg} kg` : "—"}
                    </td>
                    <td>
                      <StatusBadge status={d.status} />
                    </td>
                    <td className="text-muted" style={{ fontSize: "12px" }}>
                      {d.events?.[0]?.timestamp
                        ?.slice(0, 16)
                        .replace("T", " ") ?? "—"}
                    </td>
                    <td className="text-muted" style={{ fontSize: "12px" }}>
                      {d.expiresAt?.slice(0, 16).replace("T", " ") ?? "—"}
                    </td>
                    <td>
                      {d.status === "DELIVERED" ? (
                        <button
                          className="btn-primary btn-sm"
                          onClick={() => downloadCompliance(d, donor?.name)}
                        >
                          Download PDF
                        </button>
                      ) : (
                        <span
                          className="text-muted"
                          style={{ fontSize: "12px" }}
                        >
                          Available on delivery
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
