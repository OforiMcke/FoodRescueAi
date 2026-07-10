import { useState } from "react";
import engine from "../../core/engine.js";
import FormField from "../../components/FormField.jsx";

export default function Recipients() {
  const [recipients, setRecipients] = useState([...engine.recipients]);
  const [name, setName] = useState("");
  const [branchId, setBranch] = useState("");
  const [dietary, setDietary] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    setError("");

    const branch = branchId.trim() || (engine.branches[0]?.id ?? "br-default");

    const restrictions = dietary.trim()
      ? dietary
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

    engine.createRecipient({
      name: name.trim(),
      branchId: branch,
      dietaryRestrictions: restrictions,
    });
    setRecipients([...engine.recipients]);
    setName("");
    setBranch("");
    setDietary("");
  };

  return (
    <div>
      <div className="card mb-4">
        <h3 style={{ marginBottom: "12px" }}>Add Recipient</h3>
        <div className="form-row">
          <FormField label="Name">
            <input
              placeholder="e.g. Hope Shelter"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormField>
          <FormField label="Dietary Restrictions">
            <input
              placeholder="Nut-Free, Vegetarian,…"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
            />
          </FormField>
          <FormField label="Branch ID (optional)">
            <input
              placeholder="Auto-selects first branch"
              value={branchId}
              onChange={(e) => setBranch(e.target.value)}
            />
          </FormField>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button className="btn-primary" onClick={handleAdd}>
              + Add Recipient
            </button>
          </div>
        </div>
        {error && (
          <p
            style={{ color: "var(--red)", fontSize: "12px", marginTop: "4px" }}
          >
            {error}
          </p>
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: "12px" }}>
          All Recipients
          <span
            className="text-muted"
            style={{ fontWeight: 400, marginLeft: "8px" }}
          >
            ({recipients.length})
          </span>
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Dietary Restrictions</th>
                <th>Branch</th>
              </tr>
            </thead>
            <tbody>
              {recipients.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <div className="empty-state">
                      No recipients yet. Add one above.
                    </div>
                  </td>
                </tr>
              ) : (
                recipients.map((r) => (
                  <tr key={r.id}>
                    <td className="text-mono">{r.id}</td>
                    <td style={{ fontWeight: 500 }}>{r.name}</td>
                    <td>
                      {r.dietaryRestrictions.length === 0 ? (
                        <span className="text-muted">None</span>
                      ) : (
                        r.dietaryRestrictions.map((d) => (
                          <span
                            key={d}
                            style={{
                              display: "inline-block",
                              background: "var(--green-light)",
                              color: "var(--green-dark)",
                              fontSize: "11px",
                              fontWeight: 600,
                              padding: "2px 8px",
                              borderRadius: "999px",
                              marginRight: "4px",
                            }}
                          >
                            {d}
                          </span>
                        ))
                      )}
                    </td>
                    <td className="text-mono">{r.branchId}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
