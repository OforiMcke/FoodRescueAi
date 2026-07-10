// src/pages/donor/SurplusForm.jsx

import { useState } from "react";
import engine from "../../core/engine.js";
import FormField from "../../components/FormField.jsx";

export default function SurplusForm({ user, onLogged }) {
  const [items, setItems] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [quantity, setQuantity] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = () => {
    if (!items.trim() || !expiresAt) {
      setError("Item description and expiry time are required.");
      return;
    }
    setError("");

    const donor =
      engine.donors.find((d) => d.contactEmail === user.email) ??
      engine.donors[0];

    if (!donor) {
      setError("No donor profile found.");
      return;
    }

    const branch = engine.branches[0]?.id ?? "br-default";

    engine.createDonation({
      donorId: donor.id,
      branchId: branch,
      items: items.trim() + (quantity ? ` (Qty: ${quantity})` : ""),
      weightKg: parseFloat(weightKg) || 0,
      expiresAt,
      source: "donor",
    });

    setSuccess(`Surplus logged successfully — "${items.trim()}"`);
    setItems("");
    setWeightKg("");
    setQuantity("");
    setExpiresAt("");
    setNotes("");

    setTimeout(() => {
      setSuccess("");
      onLogged();
    }, 1500);
  };

  return (
    <div>
      <h2>Log Surplus</h2>
      <p
        className="text-muted"
        style={{ marginBottom: "20px", fontSize: "13px" }}
      >
        Fill in the details of your available surplus food. Once submitted it
        enters the matching queue.
      </p>

      <div className="card">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <FormField label="Item Description *">
            <input
              placeholder="e.g. Assorted Bakery, Cooked Rice, Fresh Vegetables"
              value={items}
              onChange={(e) => setItems(e.target.value)}
            />
          </FormField>

          <div className="form-row">
            <FormField label="Quantity">
              <input
                type="number"
                placeholder="e.g. 30"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </FormField>
            <FormField label="Weight (kg)">
              <input
                type="number"
                step="0.1"
                placeholder="e.g. 15.5"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
              />
            </FormField>
          </div>

          <div className="form-row">
            <FormField label="Available From *">
              <input
                type="datetime-local"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
              />
            </FormField>
          </div>

          <FormField label="Notes (optional)">
            <textarea
              rows={3}
              placeholder="Allergens, storage instructions, pickup access notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              style={{ resize: "vertical" }}
            />
          </FormField>

          {error && (
            <p style={{ color: "var(--red)", fontSize: "13px" }}>{error}</p>
          )}
          {success && (
            <p
              style={{
                color: "var(--green-dark)",
                fontSize: "13px",
                background: "var(--green-light)",
                padding: "10px",
                borderRadius: "6px",
              }}
            >
              {success}
            </p>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button
              className="btn-primary"
              onClick={handleSubmit}
              style={{ padding: "10px 24px", fontSize: "14px" }}
            >
              Submit Surplus
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
