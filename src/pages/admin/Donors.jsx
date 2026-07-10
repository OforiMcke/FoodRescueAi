import { useState } from "react";
import engine from "../../core/engine.js";
import FormField from "../../components/FormField.jsx";

export default function Donors() {
  const [donors, setDonors] = useState([...engine.donors]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [branchId, setBranch] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!name.trim() || !email.trim()) {
      setError("Name and email are required.");
      return;
    }
    setError("");
    const branch = branchId.trim() || (engine.branches[0]?.id ?? "br-default");

    engine.createDonor({
      name: name.trim(),
      branchId: branch,
      contactEmail: email.trim(),
    });
    setDonors([...engine.donors]);
    setName("");
    setEmail("");
    setBranch("");
  };

  return (
    <div>
      <div className="card mb-4">
        <h3 style={{ marginBottom: "12px" }}>Add Donor</h3>
        <div className="form-row">
          <FormField label="Name">
            <input
              placeholder="e.g. Downtown Plaza"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormField>
          <FormField label="Contact Email">
            <input
              type="email"
              placeholder="donor@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              + Add Donor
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
          All Donors
          <span
            className="text-muted"
            style={{ fontWeight: 400, marginLeft: "8px" }}
          >
            ({donors.length})
          </span>
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Branch</th>
              </tr>
            </thead>
            <tbody>
              {donors.length === 0 ? (
                <tr>
                  <td colSpan={4}>
                    <div className="empty-state">
                      No donors yet. Add one above.
                    </div>
                  </td>
                </tr>
              ) : (
                donors.map((d) => (
                  <tr key={d.id}>
                    <td className="text-mono">{d.id}</td>
                    <td style={{ fontWeight: 500 }}>{d.name}</td>
                    <td className="text-muted">{d.contactEmail}</td>
                    <td className="text-mono">{d.branchId}</td>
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
