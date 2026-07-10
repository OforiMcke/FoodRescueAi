// src/pages/donor/DonorStats.jsx

import engine from "../../core/engine.js";

export default function DonorStats({ user }) {
  const donor =
    engine.donors.find((d) => d.contactEmail === user.email) ??
    engine.donors[0];

  const all = donor ? engine.getDonationsByDonor(donor.id) : [];
  const delivered = all.filter((d) => d.status === "DELIVERED");
  const active = all.filter(
    (d) => !["DELIVERED", "CANCELLED", "SPOILED"].includes(d.status),
  );
  const totalKg = delivered.reduce((sum, d) => sum + (d.weightKg || 0), 0);
  const meals = Math.floor(totalKg / 0.4);

  const STATS = [
    {
      label: "KG Diverted",
      value: totalKg.toFixed(1) + " kg",
      color: "var(--green-mid)",
    },
    { label: "Meals Enabled", value: meals, color: "var(--blue)" },
    {
      label: "Deliveries Complete",
      value: delivered.length,
      color: "var(--green-dark)",
    },
    {
      label: "Active Now",
      value: active.length,

      color: "var(--yellow)",
    },
    {
      label: "Total Logged",
      value: all.length,
      color: "var(--purple)",
    },
    {
      label: "CO2 Saved (est.)",
      value: (totalKg * 2.5).toFixed(1) + " kg",
      color: "var(--greenmid)",
    },
  ];

  return (
    <div>
      <h2>Impact Dashboard</h2>
      <p
        className="text-muted"
        style={{ marginBottom: "20px", fontSize: "13px" }}
      >
        Your contribution to reducing food waste and feeding the community.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        {STATS.map((s) => (
          <div key={s.label} className="card" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "28px", fontWeight: 700, color: s.color }}>
              {s.value}
            </div>
            <div
              className="text-muted"
              style={{ fontSize: "12px", marginTop: "4px" }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {delivered.length > 0 && (
        <div className="card">
          <h3 style={{ marginBottom: "12px" }}>Recent Deliveries</h3>
          <table>
            <thead>
              <tr>
                <th>Items</th>
                <th>Weight</th>
                <th>Delivered</th>
              </tr>
            </thead>
            <tbody>
              {[...delivered]
                .reverse()
                .slice(0, 5)
                .map((d) => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 500 }}>{d.items}</td>
                    <td className="text-muted">{d.weightKg ?? "—"} kg</td>
                    <td className="text-muted" style={{ fontSize: "12px" }}>
                      {d.events
                        ?.find((e) => e.to === "DELIVERED")
                        ?.timestamp?.slice(0, 16)
                        .replace("T", " ") ?? "—"}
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
