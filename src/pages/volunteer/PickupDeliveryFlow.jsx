// src/pages/volunteer/PickupDeliveryFlow.jsx
import { useState } from "react";
import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import StatusBadge from "../../components/StatusBadge.jsx";
import "./PickupDeliveryFlow.css";

export default function PickupDeliveryFlow({ user, donationId, onComplete }) {
  //const [photo, setPhoto] = useState(null);
  // const [streaming, setStreaming] = useState(false);
  const [feedback, setFeedback] = useState("");
  //const videoRef = useRef(null);
  //const streamRef = useRef(null);

  const vol =
    engine.volunteers.find((v) => v.name === user.name) ?? engine.volunteers[0];

  const donation = donationId
    ? engine.donations.find((d) => d.id === donationId)
    : engine.donations.find(
        (d) =>
          [
            DonationStatus.ASSIGNED,
            DonationStatus.PICKED_UP,
            DonationStatus.EN_ROUTE,
          ].includes(d.status) && d.volunteerId === vol?.id,
      );

  if (!donation)
    return (
      <div className="card">
        <div className="empty-state">
          No active job execution scope running.
        </div>
      </div>
    );

  const donor = engine.donors.find((x) => x.id === donation.donorId);
  const recipient = engine.recipients.find(
    (x) => x.id === donation.recipientId,
  );

  const nextStatus =
    donation.status === DonationStatus.ASSIGNED
      ? DonationStatus.PICKED_UP
      : donation.status === DonationStatus.PICKED_UP
        ? DonationStatus.EN_ROUTE
        : DonationStatus.DELIVERED;
  const nextLabel =
    donation.status === DonationStatus.ASSIGNED
      ? "Confirm Package Pickup"
      : donation.status === DonationStatus.PICKED_UP
        ? "Mark En Route"
        : "Confirm Delivery Handoff";

  const handleTransition = (status) => {
    try {
      engine.transitionDonation(donation.id, status, { actor: "volunteer" });
      setFeedback(`Status successfully updated to ${status}`);
      if (status === DonationStatus.DELIVERED)
        setTimeout(() => onComplete(), 1000);
    } catch (err) {
      setFeedback("Error: " + err.message);
    }
  };

  return (
    <div className="card" style={{ padding: "16px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "12px",
        }}
      >
        <h3>Run: {donation.items}</h3>
        <StatusBadge status={donation.status} />
      </div>
      <div
        style={{
          fontSize: "13px",
          color: "var(--grey-600)",
          marginBottom: "16px",
        }}
      >
        <div>
          <strong>From:</strong> {donor?.name || "Hub Pickup"}
        </div>
        <div>
          <strong>To:</strong> {recipient?.name || "Recipient Dropoff"}
        </div>
      </div>
      {feedback && (
        <p
          style={{
            fontSize: "12px",
            color: "var(--green)",
            marginBottom: "8px",
          }}
        >
          {feedback}
        </p>
      )}
      {donation.status !== DonationStatus.DELIVERED ? (
        <button
          className="btn-primary"
          style={{ width: "100%" }}
          onClick={() => handleTransition(nextStatus)}
        >
          {nextLabel}
        </button>
      ) : (
        <div className="empty-state">Job is complete.</div>
      )}
    </div>
  );
}
