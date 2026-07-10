// src/pages/recipient/ReceiptHistory.jsx
import { useState, useEffect } from "react";
import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import StatusBadge from "../../components/StatusBadge.jsx";

export default function ReceiptHistory({ user }) {
  const [deliveredDonations, setDeliveredDonations] = useState([]);

  const recipient =
    engine.recipients.find((r) => r.name === user.name) ?? engine.recipients[0];

  useEffect(() => {
    if (!recipient) return;

    const history = engine.donations.filter(
      (d) =>
        d.recipientId === recipient.id && d.status === DonationStatus.DELIVERED,
    );

    setDeliveredDonations(history);
  }, [recipient, user.name]);

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h2>Receipt History</h2>
        <p style={{ fontSize: "13px", color: "var(--grey-600)" }}>
          A historical log of all food donations successfully delivered to your
          facility.
        </p>
      </div>

      {deliveredDonations.length === 0 ? (
        <div className="card" style={{ padding: "40px", textAlign: "center" }}>
          <div className="empty-state">No delivered receipts found.</div>
        </div>
      ) : (
        <div className="card" style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Donation ID</th>
                <th>Items</th>
                <th>Weight</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {deliveredDonations.map((d) => (
                <tr key={d.id}>
                  <td className="text-mono" style={{ fontSize: "12px" }}>
                    {d.id}
                  </td>
                  <td style={{ fontWeight: 500 }}>{d.items}</td>
                  <td className="text-muted">{d.weightKg} kg</td>
                  <td>
                    <StatusBadge status={d.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
