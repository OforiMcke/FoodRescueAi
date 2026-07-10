// src/pages/recipient/MatchFeed.jsx
import { useState } from "react";
import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import StatusBadge from "../../components/StatusBadge.jsx";

export default function MatchFeed({ user, onRespond }) {
  const [msg, setMsg] = useState("");
  const rec =
    engine.recipients.find((r) => r.name === user.name) ?? engine.recipients[0];

  // Robust lookup filtering via direct assignment OR the core matches table
  const offered = engine.donations.filter((d) => {
    const isTarget =
      d.recipientId === rec?.id ||
      engine.matches.some(
        (m) => m.donationId === d.id && m.recipientId === rec?.id,
      );
    return (
      isTarget &&
      (d.status === DonationStatus.OFFERED ||
        d.status === DonationStatus.MATCHED)
    );
  });

  const pending = engine.donations.filter(
    (d) => d.status === DonationStatus.PENDING_MATCH,
  );

  const respond = (id, accept) => {
    try {
      engine.transitionDonation(
        id,
        accept ? DonationStatus.ACCEPTED : DonationStatus.CANCELLED,
        {
          actor: "recipient",
          reason: accept ? "Recipient accepted matching" : "Recipient declined",
        },
      );
      setMsg(accept ? "Match accepted successfully!" : "Match declined.");
      setTimeout(() => (setMsg(""), onRespond()), 1200);
    } catch (err) {
      setMsg("Error: " + err.message);
    }
  };

  return (
    <div>
      <h2>Incoming Match Feed</h2>
      {msg && (
        <div
          style={{
            color: msg.startsWith("3") ? "var(--green)" : "var(--red)",
            fontSize: "13px",
            marginBottom: "12px",
          }}
        >
          {msg.replace(/^[37]\s*/, "")}
        </div>
      )}

      {offered.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h3>Action Required ({offered.length})</h3>
          {offered.map((d) => (
            <div
              key={d.id}
              className="card"
              style={{ padding: "12px", marginBottom: "8px" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 600,
                }}
              >
                <span>{d.items}</span>
                <span>{d.weightKg} kg</span>
              </div>
              <div style={{ margin: "6px 0 10px" }}>
                <StatusBadge status={d.status} />
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  className="btn-primary"
                  onClick={() => respond(d.id, true)}
                >
                  Accept Offer
                </button>
                <button
                  className="btn-ghost"
                  onClick={() => respond(d.id, false)}
                >
                  Decline
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {pending.length > 0 && (
        <div>
          <h3 style={{ color: "var(--grey-600)" }}>
            Pending Routing ({pending.length})
          </h3>
          <div
            className="card"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              padding: "12px",
            }}
          >
            {pending.map((d) => (
              <div
                key={d.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                }}
              >
                <span>
                  {d.items} ({d.weightKg}kg)
                </span>
                <StatusBadge status={d.status} />
              </div>
            ))}
          </div>
        </div>
      )}

      {offered.length === 0 && pending.length === 0 && (
        <div className="card empty-state">No matches available right now.</div>
      )}
    </div>
  );
}
