// src/pages/volunteer/JobFeed.jsx
import { useState } from "react";
import engine from "../../core/engine.js";
import StatusBadge from "../../components/StatusBadge.jsx";
import { DonationStatus } from "../../core/enums.js";
export default function JobFeed({ user, onAccept }) {
  const [msg, setMsg] = useState("");
  const vol =
    engine.volunteers.find((v) => v.name === user.name) ?? engine.volunteers[0];

  const jobs = engine.donations.filter(
    (d) =>
      d.status === "ASSIGNED" && (d.volunteerId === vol?.id || !d.volunteerId),
  );

  const handleAction = (id, accept) => {
    try {
      if (accept) {
        const d = engine.donations.find((x) => x.id === id);
        if (d && vol && !d.volunteerId) {
          d.volunteerId = vol.id;
          vol.available = false;
        }
        engine.transitionDonation(id, DonationStatus.PICKED_UP, {
          actor: "volunteer",
          reason: "Accepted pickup",
        });

        setMsg("Job accepted — marked as Picked Up!");
        setTimeout(() => {
          setMsg("");
          onAccept(id);
        }, 1200);
      } else {
        engine.transitionDonation(id, DonationStatus.PENDING_MATCH, {
          actor: "volunteer",
          reason: "Declined job",
        });
        setMsg("Job declined.");
        setTimeout(() => setMsg(""), 1200);
      }
    } catch (err) {
      setMsg("Error: " + err.message);
    }
  };

  return (
    <div>
      <h2>Available Jobs ({jobs.length})</h2>
      {msg && (
        <div
          style={{
            color: msg.startsWith("3") ? "var(--green)" : "var(--red)",
            fontSize: "12px",
            marginBottom: "10px",
          }}
        >
          {msg.replace(/^[37]\s*/, "")}
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {jobs.length === 0 ? (
          <div className="card empty-state">No jobs available right now.</div>
        ) : (
          jobs.map((d) => (
            <div
              key={d.id}
              className="card job-card"
              style={{
                borderLeft: "4px solid var(--green-mid)",
                padding: "16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: "15px" }}>
                    {d.items}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--grey-500)" }}>
                    {d.weightKg ? `${d.weightKg} kg` : "—"} • Expires:{" "}
                    {d.expiresAt?.slice(11, 16) ?? "N/A"}
                  </div>
                </div>
                <StatusBadge status={d.status} />
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "8px",
                  fontSize: "12px",
                  marginBottom: "12px",
                }}
              >
                <div
                  style={{
                    background: "var(--grey-100)",
                    padding: "8px",
                    borderRadius: "6px",
                  }}
                >
                  <div>Pickup From</div>
                  <span className="text-muted">
                    {engine.donors.find((x) => x.id === d.donorId)?.name ?? "—"}
                  </span>
                </div>
                <div
                  style={{
                    background: "var(--grey-100)",
                    padding: "8px",
                    borderRadius: "6px",
                  }}
                >
                  <div>Deliver To</div>
                  <span className="text-muted">
                    {engine.recipients.find((x) => x.id === d.recipientId)
                      ?.name ?? "TBD"}
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  className="btn-primary"
                  onClick={() => handleAction(d.id, true)}
                >
                  Accept Job
                </button>
                <button
                  className="btn-ghost"
                  onClick={() => handleAction(d.id, false)}
                >
                  Decline
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
