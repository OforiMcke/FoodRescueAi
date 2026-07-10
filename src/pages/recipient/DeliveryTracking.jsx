import engine from "../../core/engine.js";
import StatusBadge from "../../components/StatusBadge.jsx";

const PROGRESS = {
  ACCEPTED: { pct: 20, label: "Accepted — awaiting volunteer assignment" },
  ASSIGNED: { pct: 40, label: "Volunteer assigned — awaiting pickup" },
  PICKED_UP: { pct: 65, label: "Picked up — volunteer heading to you" },
  EN_ROUTE: { pct: 85, label: "En route — arriving soon" },
  DELIVERED: { pct: 100, label: "Delivered 3" },
};

export default function DeliveryTracking({ user }) {
  const recipient =
    engine.recipients.find((r) => r.name === user.name) ?? engine.recipients[0];

  const active = recipient
    ? engine
        .getDonationsByRecipient(recipient.id)
        .filter((d) =>
          [
            "ACCEPTED",
            "ASSIGNED",
            "PICKED UP",
            "EN ROUTE",
            "DELIVERED",
          ].includes(d.status),
        )
    : [];

  return (
    <div>
      <h2>Active Delivery</h2>
      <p
        className="text-muted"
        style={{ marginBottom: "20px", fontSize: "13px" }}
      >
        Track the progress of incoming food donations.
      </p>

      {active.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            No active deliveries. Accept a match to see it tracked here.
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {active.map((d) => {
            const progress = PROGRESS[d.status] ?? { pct: 0, label: d.status };
            const donor = engine.donors.find((x) => x.id === d.donorId);
            const volunteer = engine.volunteers.find(
              (v) => v.id === d.volunteerId,
            );

            return (
              <div key={d.id} className="card">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "15px" }}>
                      {d.items}
                    </div>
                    <div
                      className="text-muted"
                      style={{ fontSize: "12px", marginTop: "2px" }}
                    >
                      From: {donor?.name ?? "—"}
                      {d.weightKg ? ` · ${d.weightKg} kg` : ""}
                    </div>
                  </div>
                  <StatusBadge status={d.status} />
                </div>

                <div style={{ marginBottom: "12px" }}>
                  <div
                    style={{
                      background: "var(--grey-200)",
                      borderRadius: "999px",
                      height: "8px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${progress.pct}%`,
                        background:
                          d.status === "DELIVERED"
                            ? "var(--green-dark)"
                            : "var(--green-mid)",
                        height: "100%",
                        borderRadius: "999px",
                        transition: "width 0.4s ease",
                      }}
                    />
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--grey-600)",
                      marginTop: "6px",
                    }}
                  >
                    {progress.label}
                  </p>
                </div>

                {volunteer && (
                  <div
                    style={{
                      background: "var(--green-pale)",
                      padding: "10px 12px",
                      borderRadius: "6px",
                      fontSize: "12px",
                    }}
                  >
                    <strong>Volunteer:</strong> {volunteer.name}
                  </div>
                )}

                {d.events?.length > 0 && (
                  <div style={{ marginTop: "12px" }}>
                    <p
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "var(--grey-600)",
                        marginBottom: "6px",
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                      }}
                    >
                      Timeline
                    </p>
                    {d.events.map((ev, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          gap: "8px",
                          fontSize: "12px",
                          color: "var(--grey-600)",
                          marginBottom: "3px",
                        }}
                      >
                        <span
                          style={{ color: "var(--green-mid)", fontWeight: 600 }}
                        >
                          {ev.timestamp.slice(11, 16)}
                        </span>
                        <span>
                          {ev.from ? `${ev.from} -> ${ev.to}` : ev.type}
                          {ev.actor ? ` · ${ev.actor}` : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
