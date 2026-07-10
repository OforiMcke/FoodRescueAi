import engine from "../../core/engine.js";
import StatusBadge from "../../components/StatusBadge.jsx";

export default function ActiveRoute({ user }) {
  const volunteer =
    engine.volunteers.find((v) => v.name === user.name) ?? engine.volunteers[0];

  const active = engine.donations.filter(
    (d) =>
      ["PICKED UP", "EN ROUTE"].includes(d.status) &&
      d.volunteerId === volunteer?.id,
  );

  const completed = engine.donations.filter(
    (d) => d.status === "DELIVERED" && d.volunteerId === volunteer?.id,
  );

  return (
    <div>
      <h2>My Route</h2>
      <p
        className="text-muted"
        style={{ marginBottom: "20px", fontSize: "13px" }}
      >
        Your active pickups and deliveries in order.
      </p>

      {active.length === 0 ? (
        <div className="card mb-4">
          <div className="empty-state">
            No active stops. Accept a job to begin your route.
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: "24px" }}>
          <h3 style={{ marginBottom: "12px", color: "var(--green-dark)" }}>
            Active Stops ({active.length})
          </h3>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {active.map((d, index) => {
              const donor = engine.donors.find((x) => x.id === d.donorId);
              const match = engine.matches.find((m) => m.donationId === d.id);
              const recipient = match
                ? engine.recipients.find((r) => r.id === match.recipientId)
                : null;

              return (
                <div
                  key={d.id}
                  className="card"
                  style={{
                    borderLeft: "4px solid var(--green-mid)",
                    position: "relative",
                    padding: "16px",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: "16px",
                      right: "16px",
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "var(--green-mid)",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      fontSize: "13px",
                    }}
                  >
                    {index + 1}
                  </div>

                  <div style={{ marginBottom: "10px" }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: "15px",
                        paddingRight: "36px",
                      }}
                    >
                      {d.items}
                    </div>
                    <div style={{ marginTop: "4px" }}>
                      <StatusBadge status={d.status} />
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "8px",
                      fontSize: "12px",
                    }}
                  >
                    <div
                      style={{
                        background: "var(--grey-100)",
                        padding: "8px",
                        borderRadius: "6px",
                      }}
                    >
                      <div style={{ fontWeight: 600, marginBottom: "2px" }}>
                        Pickup
                      </div>
                      <div className="text-muted">{donor?.name ?? "—"}</div>
                    </div>
                    <div
                      style={{
                        background: "var(--grey-100)",
                        padding: "8px",
                        borderRadius: "6px",
                      }}
                    >
                      <div style={{ fontWeight: 600, marginBottom: "2px" }}>
                        Dropoff
                      </div>
                      <div className="text-muted">
                        {recipient?.name ?? "TBD"}
                      </div>
                    </div>
                  </div>

                  {d.weightKg ? (
                    <div
                      style={{
                        marginTop: "8px",
                        fontSize: "12px",
                        color: "var(--grey-600)",
                      }}
                    >
                      {d.weightKg} kg &nbsp;·&nbsp; ~
                      {(d.weightKg * 2.5).toFixed(1)} kg CO₂ saved
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {completed.length > 0 && (
        <div>
          <h3 style={{ marginBottom: "12px", color: "var(--grey-600)" }}>
            Completed Today ({completed.length})
          </h3>
          <div className="card">
            <table>
              <thead>
                <tr>
                  <th>Items</th>
                  <th>Weight</th>
                  <th>Delivered At</th>
                </tr>
              </thead>
              <tbody>
                {[...completed].reverse().map((d) => {
                  const deliveryEvent = d.events?.find(
                    (e) => e.to === "DELIVERED",
                  );
                  return (
                    <tr key={d.id}>
                      <td style={{ fontWeight: 500 }}>{d.items}</td>
                      <td className="text-muted">
                        {d.weightKg ? `${d.weightKg} kg` : "—"}
                      </td>
                      <td className="text-muted" style={{ fontSize: "12px" }}>
                        {deliveryEvent?.timestamp
                          ?.slice(0, 16)
                          .replace("T", " ") ?? "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
