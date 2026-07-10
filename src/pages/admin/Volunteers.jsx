import { useState } from "react";
import engine from "../../core/engine.js";
import FormField from "../../components/FormField.jsx";

export default function Volunteers() {
  const [volunteers, setVolunteers] = useState([...engine.volunteers]);
  const [name, setName] = useState("");
  const [branchId, setBranch] = useState("");
  const [available, setAvailable] = useState(true);
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    setError("");

    const branch = branchId.trim() || (engine.branches[0]?.id ?? "br-default");

    engine.createVolunteer({ name: name.trim(), branchId: branch, available });
    setVolunteers([...engine.volunteers]);
    setName("");
    setBranch("");
    setAvailable(true);
  };

  const toggleAvailability = (volunteerId) => {
    const v = engine.volunteers.find((v) => v.id === volunteerId);
    if (v) {
      v.available = !v.available;
      setVolunteers([...engine.volunteers]);
    }
  };

  return (
    <div>
      <div className="card mb-4">
        <h3 style={{ marginBottom: "12px" }}>Add Volunteer</h3>
        <div className="form-row">
          <FormField label="Full Name">
            <input
              placeholder="e.g. Sarah Mensah"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </FormField>
          <FormField label="Branch ID (optional)">
            <input
              placeholder="Auto-selects first branch"
              value={branchId}
              onChange={(e) => setBranch(e.target.value)}
            />
          </FormField>
          <FormField label="Available">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                paddingTop: "6px",
              }}
            >
              <input
                type="checkbox"
                id="avail-check"
                checked={available}
                onChange={(e) => setAvailable(e.target.checked)}
                style={{ width: "auto", cursor: "pointer" }}
              />
              <label
                htmlFor="avail-check"
                style={{
                  fontSize: "13px",
                  textTransform: "none",
                  letterSpacing: 0,
                  color: "var(--grey-800)",
                  cursor: "pointer",
                }}
              >
                Available for jobs
              </label>
            </div>
          </FormField>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button className="btn-primary" onClick={handleAdd}>
              + Add Volunteer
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
          All Volunteers
          <span
            className="text-muted"
            style={{ fontWeight: 400, marginLeft: "8px" }}
          >
            ({volunteers.length})
          </span>
        </h3>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Branch</th>
                <th>Availability</th>
                <th>Toggle</th>
              </tr>
            </thead>
            <tbody>
              {volunteers.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="empty-state">
                      No volunteers yet. Add one above.
                    </div>
                  </td>
                </tr>
              ) : (
                volunteers.map((v) => (
                  <tr key={v.id}>
                    <td className="text-mono">{v.id}</td>
                    <td style={{ fontWeight: 500 }}>{v.name}</td>
                    <td className="text-mono">{v.branchId}</td>
                    <td>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "3px 10px",
                          borderRadius: "999px",
                          fontSize: "11px",
                          fontWeight: 600,
                          background: v.available
                            ? "var(--status-confirmed)"
                            : "var(--status-cancelled)",
                          color: v.available ? "#065f46" : "#991b1b",
                        }}
                      >
                        {v.available ? "AVAILABLE" : "OFFLINE"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-ghost btn-sm"
                        onClick={() => toggleAvailability(v.id)}
                      >
                        {v.available ? "Go Offline" : "Go Online"}
                      </button>
                    </td>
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
