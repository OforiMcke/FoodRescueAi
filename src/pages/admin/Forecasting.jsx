// src/pages/admin/Forecasting.jsx
import { useState } from "react";
import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import { PredictionCard } from "../donor/PredictionCard.jsx";

export default function Forecasting() {
  const [predictions, setPredictions] = useState(() =>
    engine.donations.filter((d) => d.status === DonationStatus.PREDICTED),
  );

  const handlePreAuthorize = (donationId) => {
    try {
      engine.transitionDonation(donationId, DonationStatus.CONFIRMED, {
        actor: "donor",
      });

      const luckyRecipient = engine.recipients[0];
      const activeVolunteer = engine.volunteers.find((v) => v.available);

      if (luckyRecipient && activeVolunteer) {
        engine.transitionDonation(donationId, DonationStatus.MATCHED, {
          actor: "system",
          recipientId: luckyRecipient.id,
          volunteerId: activeVolunteer.id,
        });
      }

      setPredictions(
        engine.donations.filter((d) => d.status === DonationStatus.PREDICTED),
      );
    } catch (err) {
      console.error("Logistics activation error:", err);
    }
  };

  return (
    <div className="module-stack" style={{ animation: "fadeIn 0.2s ease-out" }}>
      <div style={{ marginBottom: "20px" }}>
        <h2
          style={{ fontSize: "20px", fontWeight: "600", marginBottom: "4px" }}
        >
          Predictive Surplus Feed
        </h2>
        <p className="text-muted" style={{ fontSize: "13px" }}>
          AI systems calculate these options based on location history. Review
          and pre-authorize logistics before surplus occurs.
        </p>
      </div>

      {predictions.length === 0 ? (
        <div className="card text-center" style={{ padding: "48px 24px" }}>
          <h4 style={{ fontWeight: "500", color: "var(--grey-600)" }}>
            All clear! No pending surplus forecasts for your active branches.
          </h4>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {predictions.map((donation) => {
            const donorProfile = engine.donors.find(
              (d) => d.id === donation.donorId,
            );

            const cardData = {
              id: donation.id,
              foodType: donation.items,
              locationName: donorProfile
                ? `${donorProfile.name} (Branch: ${donation.branchId})`
                : `Branch ID: ${donation.branchId}`,
              qtyMinKg: Math.max(1, Math.floor(donation.weightKg * 0.85)),
              qtyMaxKg: Math.ceil(donation.weightKg * 1.15),
              probability: 0.86,
              deadline:
                donation.expiresAt ||
                new Date(Date.now() + 4 * 36e5).toISOString(),
            };

            return (
              <PredictionCard
                key={donation.id}
                prediction={cardData}
                onConfirm={handlePreAuthorize}
                isLoading={false}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
