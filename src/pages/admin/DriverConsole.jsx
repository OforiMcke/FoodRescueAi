// src/pages/admin/DriverConsole.jsx
import { useState } from "react";
import engine from "../../core/engine.js";
import { DonationStatus } from "../../core/enums.js";
import StatusBadge from "../../components/StatusBadge.jsx";

export default function DriverConsole() {
  const sampleDriver = engine.volunteers[0];
  const [activeJobs, setActiveJobs] = useState(() =>
    engine.donations.filter(
      (d) =>
        d.volunteerId === sampleDriver?.id &&
        d.status !== DonationStatus.DELIVERED,
    ),
  );

  const handleMilestoneUpdate = (jobId, nextStatus) => {
    try {
      engine.transitionDonation(jobId, nextStatus, {
        actor: "volunteer",
        volunteerId: sampleDriver.id,
      });
      setActiveJobs(
        engine.donations.filter(
          (d) =>
            d.volunteerId === sampleDriver?.id &&
            d.status !== DonationStatus.DELIVERED,
        ),
      );
    } catch (err) {
      alert(err.message);
    }
  };

  if (!sampleDriver) {
    return (
      <div className="card text-center">
        Please add a volunteer profile to explore the driver engine interface.
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <h2>Driver Active Tracking Console ({activeJobs.length})</h2>
      {activeJobs.map((job) => (
        <div
          key={job.id}
          className="card"
          style={{ padding: "16px", borderLeft: "4px solid var(--blue)" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span style={{ fontWeight: 600 }}>
              {job.items} ({job.weightKg}kg)
            </span>
            <StatusBadge status={job.status} />
          </div>
          <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
            {job.status === DonationStatus.ASSIGNED && (
              <button
                className="btn-primary"
                style={{ width: "100%" }}
                onClick={() =>
                  handleMilestoneUpdate(job.id, DonationStatus.PICKED_UP)
                }
              >
                Confirm Collection & Scan Packages
              </button>
            )}
            {job.status === DonationStatus.PICKED_UP && (
              <button
                className="btn-primary"
                style={{ width: "100%", background: "var(--blue)" }}
                onClick={() =>
                  handleMilestoneUpdate(job.id, DonationStatus.EN_ROUTE)
                }
              >
                Start Navigation Handoff →
              </button>
            )}
            {job.status === DonationStatus.EN_ROUTE && (
              <button
                className="btn-primary"
                style={{ width: "100%", background: "var(--green-dark)" }}
                onClick={() =>
                  handleMilestoneUpdate(job.id, DonationStatus.DELIVERED)
                }
              >
                ✓ Confirm Delivery Receipt
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
