// src/pages/admin/Donations.jsx
import { useState } from "react";
import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import StatusBadge from "../../components/StatusBadge.jsx";
import Modal from "../../components/Modal.jsx";
import FormField from "../../components/FormField.jsx";
import "./Donations.css";

const NEXT_ACTIONS = {
  [DonationStatus.PREDICTED]: [
    { label: "Confirm", next: "CONFIRMED", style: "btn-primary" },
    { label: "Cancel", next: "CANCELLED", style: "btn-danger" },
  ],
  [DonationStatus.CONFIRMED]: [
    { label: "Match", next: "MATCHED", style: "btn-primary" },
    { label: "Cancel", next: "CANCELLED", style: "btn-danger" },
  ],
  [DonationStatus.MATCHED]: [
    { label: "Pick up", next: "PICKED UP", style: "btn-primary" },
    { label: "Cancel", next: "CANCELLED", style: "btn-danger" },
  ],

  [DonationStatus.MANUAL_LOG]: [
    { label: "Pending Match", next: "PENDING MATCH", style: "btn-primary" },
    { label: "Cancel", next: "CANCELLED", style: "btn-danger" },
  ],
  [DonationStatus.PENDING_MATCH]: [
    { label: "Offer", next: "OFFERED", style: "btn-primary" },
    { label: "Cancel", next: "CANCELLED", style: "btn-danger" },
  ],
  [DonationStatus.OFFERED]: [
    { label: "Accept", next: "ACCEPTED", style: "btn-primary" },
    { label: "Cancel", next: "CANCELLED", style: "btn-danger" },
  ],
  [DonationStatus.ACCEPTED]: [
    { label: "Assign", next: "ASSIGNED", style: "btn-primary" },
    { label: "Cancel", next: "CANCELLED", style: "btn-danger" },
  ],
  [DonationStatus.ASSIGNED]: [
    { label: "Pick up", next: "PICKED UP", style: "btn-primary" },
    { label: "Cancel", next: "CANCELLED", style: "btn-danger" },
  ],

  [DonationStatus.PICKED_UP]: [
    { label: "En Route", next: "EN ROUTE", style: "btn-primary" },
    { label: "Spoil", next: "SPOILED", style: "btn-danger" },
  ],
  [DonationStatus.EN_ROUTE]: [
    { label: "Deliver", next: "DELIVERED", style: "btn-primary" },
    { label: "Spoil", next: "SPOILED", style: "btn-danger" },
  ],

  [DonationStatus.DELIVERED]: [],
  [DonationStatus.CANCELLED]: [],
  [DonationStatus.SPOILED]: [],
};
export default function Donations() {
  const [donations, setDonations] = useState([...engine.donations]);
  const [showAddModal, setShowAdd] = useState(false);
  const [showAssignId, setShowAssignId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");

  const refresh = () => setDonations([...engine.donations]);

  const handleTransition = (donationId, newStatus) => {
    if ([DonationStatus.OFFERED, DonationStatus.ASSIGNED].includes(newStatus)) {
      setShowAssignId(donationId);
      return;
    }
    try {
      engine.transitionDonation(donationId, newStatus, { actor: "admin" });
      refresh();
    } catch (err) {
      alert(err.message);
    }
  };

  const displayed =
    statusFilter === "All"
      ? donations
      : donations.filter((d) => d.status === statusFilter);

  return (
    <div>
      <div className="donations-header">
        <div className="donations-controls">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter-select"
          >
            <option value="All">All Statuses</option>
            {Object.values(DonationStatus).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button className="btn-primary" onClick={() => setShowAdd(true)}>
            + Log Donation
          </button>
        </div>
      </div>

      <div className="card">
        <div className="table-responsive-wrapper">
          <table>
            <thead>
              <tr>
                <th>Items</th>
                <th>Donor</th>
                <th>Recipient</th>
                <th>Volunteer</th>
                <th>Weight</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayed.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">No donations yet.</div>
                  </td>
                </tr>
              ) : (
                displayed.map((d) => {
                  const donor = engine.donors.find((x) => x.id === d.donorId);
                  const recipient = engine.recipients.find(
                    (x) => x.id === d.recipientId,
                  );
                  const volunteer = engine.volunteers.find(
                    (x) => x.id === d.volunteerId,
                  );
                  return (
                    <tr key={d.id}>
                      <td className="item-name-cell">{d.items}</td>
                      <td className="text-muted">{donor?.name ?? "—"}</td>
                      <td className="text-muted">{recipient?.name ?? "—"}</td>
                      <td className="text-muted">{volunteer?.name ?? "—"}</td>
                      <td className="text-muted">
                        {d.weightKg ? `${d.weightKg} kg` : "—"}
                      </td>
                      <td>
                        <StatusBadge status={d.status} />
                      </td>
                      <td>
                        <div className="actions-btn-group">
                          {(NEXT_ACTIONS[d.status] || []).map((action) => (
                            <button
                              key={action.label}
                              className={`${action.style} btn-sm`}
                              onClick={() =>
                                handleTransition(d.id, action.next)
                              }
                            >
                              {action.label}
                            </button>
                          ))}
                          {(NEXT_ACTIONS[d.status] || []).length === 0 && (
                            <span className="text-muted terminal-badge">
                              Terminal
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <AddDonationModal onClose={() => setShowAdd(false)} onSave={refresh} />
      )}
      {showAssignId && (
        <AssignModal
          donationId={showAssignId}
          onClose={() => setShowAssignId(null)}
          onSave={refresh}
        />
      )}
    </div>
  );
}

function AddDonationModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    donorId: "",
    items: "",
    weightKg: "",
    expiresAt: "",
  });
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!form.items.trim() || !form.expiresAt)
      return setError("Items and expiry time are required.");
    const donor = form.donorId || engine.donors[0]?.id;
    if (!donor) return setError("Create at least one donor first.");

    engine.createDonation({
      donorId: donor,
      branchId: engine.branches[0]?.id ?? "br-default",
      items: form.items.trim(),
      weightKg: parseFloat(form.weightKg) || 0,
      expiresAt: form.expiresAt,
      source: "admin",
    });
    onSave();
    onClose();
  };

  return (
    <Modal title="Log New Donation" onClose={onClose}>
      <div className="modal-form-vertical">
        <FormField label="Donor">
          <select
            value={form.donorId}
            onChange={(e) => setForm({ ...form, donorId: e.target.value })}
          >
            <option value="">— auto-select first donor —</option>
            {engine.donors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Items Description">
          <input
            placeholder="e.g. 15kg Assorted Bakery"
            value={form.items}
            onChange={(e) => setForm({ ...form, items: e.target.value })}
          />
        </FormField>
        <FormField label="Weight (kg)">
          <input
            type="number"
            step="0.1"
            placeholder="e.g. 12.5"
            value={form.weightKg}
            onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
          />
        </FormField>
        <FormField label="Expires At">
          <input
            type="datetime-local"
            value={form.expiresAt}
            onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
          />
        </FormField>
        {error && <p className="modal-error-message">{error}</p>}
        <div className="modal-actions-right">
          <button className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleAdd}>
            Log Donation
          </button>
        </div>
      </div>
    </Modal>
  );
}

function AssignModal({ donationId, onClose, onSave }) {
  const [recipient, setRecipient] = useState("");
  const [volunteer, setVolunteer] = useState("");

  const handleAssignConfirm = () => {
    const donation = engine.donations.find((d) => d.id === donationId);
    if (!donation) return;

    if (recipient) donation.recipientId = recipient;
    if (volunteer) {
      donation.volunteerId = volunteer;
      const vol = engine.volunteers.find((v) => v.id === volunteer);
      if (vol) vol.available = false;
    }

    const nextStatus =
      donation.status === "PENDING MATCH"
        ? DonationStatus.OFFERED
        : DonationStatus.ASSIGNED;

    try {
      engine.transitionDonation(donationId, nextStatus, { actor: "admin" });
      if (recipient && volunteer) {
        engine.createMatch({
          donationId,
          recipientId: recipient,
          volunteerId: volunteer,
        });
      }
      onSave();
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Modal title="Assign Recipient & Volunteer" onClose={onClose}>
      <div className="modal-form-vertical">
        <FormField label="Recipient">
          <select
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          >
            <option value="">— select recipient —</option>
            {engine.recipients.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Volunteer">
          <select
            value={volunteer}
            onChange={(e) => setVolunteer(e.target.value)}
          >
            <option value="">— select volunteer —</option>
            {engine.volunteers
              .filter((v) => v.available)
              .map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
          </select>
        </FormField>
        <p className="modal-help-text">
          Only available volunteers are shown. Selecting both creates a Match
          record.
        </p>
        <div className="modal-actions-right">
          <button className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleAssignConfirm}>
            Confirm Assignment
          </button>
        </div>
      </div>
    </Modal>
  );
}
