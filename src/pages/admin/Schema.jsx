/*const MODELS = [
  {
    name: "Company",
    color: "#3b82f6",
    fields: [
      { name: "id", type: "string", note: "co-{timestamp}" },
      { name: "name", type: "string", note: "" },
    ],
  },
  {
    name: "Branch",
    color: "#8b5cf6",
    fields: [
      { name: "id", type: "string", note: "br-{timestamp}" },
      { name: "companyId", type: "string", note: "" },
      { name: "name", type: "string", note: "" },
      { name: "address", type: "string", note: "" },
    ],
  },
  {
    name: "Donor",
    color: "#f59e0b",
    fields: [
      { name: "id", type: "string", note: "do-{timestamp}" },
      { name: "name", type: "string", note: "" },
      { name: "branchId", type: "string", note: "" },
      { name: "contactEmail", type: "string", note: "" },
    ],
  },
  {
    name: "Recipient",
    color: "#10b981",
    fields: [
      { name: "id", type: "string", note: "re-{timestamp}" },
      { name: "name", type: "string", note: "" },
      { name: "branchId", type: "string", note: " " },
      {
        name: "dietaryRestrictions",
        type: "string[]",
        note: 'e.g. ["Nut-Free"]',
      },
    ],
  },
  {
    name: "Volunteer",
    color: "#ec4899",
    fields: [
      { name: "id", type: "string", note: "vo-{timestamp}" },
      { name: "name", type: "string", note: "" },
      { name: "branchId", type: "string", note: "" },
      { name: "available", type: "boolean", note: "default: true" },
    ],
  },
  {
    name: "User",
    color: "#6366f1",
    fields: [
      { name: "id", type: "string", note: "us-{timestamp}" },
      { name: "name", type: "string", note: "" },
      { name: "email", type: "string", note: "" },
      {
        name: "role",
        type: "UserRole",
        note: "DONOR | RECIPIENT | VOLUNTEER | ADMIN",
      },
      { name: "branchId", type: "string", note: "" },
    ],
  },
  {
    name: "Donation",
    color: "#1a7a4a",
    fields: [
      { name: "id", type: "string", note: "don-{timestamp}" },
      { name: "donorId", type: "string", note: "" },
      { name: "branchId", type: "string", note: "" },
      { name: "items", type: "string", note: "" },
      { name: "expiresAt", type: "ISO string", note: "" },
      { name: "status", type: "DonationStatus", note: "" },
    ],
  },
  {
    name: "Match",
    color: "#f97316",
    fields: [
      { name: "id", type: "string", note: "ma-{timestamp}" },
      { name: "donationId", type: "string", note: "" },
      { name: "recipientId", type: "string", note: "" },
      { name: "volunteerId", type: "string", note: "" },
    ],
  },
];

const STATUS_FLOW = [
  { status: "PREDICTED", arrow: "", color: "#fef9c3", text: "#854d0e" },
  { status: "CONFIRMED", arrow: "", color: "#d1fae5", text: "#065f46" },
  { status: "MATCHED", arrow: "", color: "#dbeafe", text: "#1e40af" },
  { status: "PICKED_UP", arrow: "", color: "#ede9fe", text: "#5b21b6" },
  { status: "EN_ROUTE", arrow: "", color: "#fce7f3", text: "#9d174d" },
  { status: "DELIVERED", arrow: "", color: "#dcfce7", text: "#14532d" },
];

export default function Schema() {
  return (
    <div>
      <h2>Data Model Reference</h2>
      <div className="card mb-4">
        <h3 style={{ marginBottom: "16px" }}>Status Lifecycle</h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "4px",
          }}
        >
          {STATUS_FLOW.map(({ status, arrow, color, text }) => (
            <div
              key={status}
              style={{ display: "flex", alignItems: "center", gap: "4px" }}
            >
              <span
                style={{
                  padding: "5px 12px",
                  borderRadius: "999px",
                  fontSize: "11px",
                  fontWeight: 700,
                  background: color,
                  color: text,
                  letterSpacing: "0.04em",
                }}
              >
                {status}
              </span>
              {arrow && (
                <span style={{ color: "var(--grey-400)", fontSize: "16px" }}>
                  {arrow}
                </span>
              )}
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: "12px",
            fontSize: "12px",
            color: "var(--grey-600)",
          }}
        >
          <span style={{ marginRight: "16px" }}>
            <strong>CANCELLED</strong>
          </span>
          <span>
            <strong>SPOILED</strong>
          </span>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "16px",
        }}
      >
        {MODELS.map((model) => (
          <div key={model.name} className="card">
            <h3
              style={{
                color: model.color,
                marginBottom: "10px",
                fontSize: "15px",
              }}
            >
              {model.name}
            </h3>
            <table>
              <thead>
                <tr>
                  <th
                    style={{
                      background: "var(--grey-100)",
                      color: "var(--grey-600)",
                    }}
                  >
                    Field
                  </th>
                  <th
                    style={{
                      background: "var(--grey-100)",
                      color: "var(--grey-600)",
                    }}
                  >
                    Type
                  </th>
                  <th
                    style={{
                      background: "var(--grey-100)",
                      color: "var(--grey-600)",
                    }}
                  >
                    Note
                  </th>
                </tr>
              </thead>
              <tbody>
                {model.fields.map((f) => (
                  <tr key={f.name}>
                    <td
                      className="text-mono"
                      style={{ color: model.color, fontSize: "12px" }}
                    >
                      {f.name}
                    </td>
                    <td
                      className="text-mono"
                      style={{ color: "var(--grey-600)", fontSize: "11px" }}
                    >
                      {f.type}
                    </td>
                    <td style={{ color: "var(--grey-400)", fontSize: "11px" }}>
                      {f.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
*/
