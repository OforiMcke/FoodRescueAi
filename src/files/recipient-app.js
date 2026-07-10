import { DonationStatus } from "../core/enums.js";

let offers = [];
let accepted = [];
let history = [];

function transitionDonation(donation, newStatus, role) {
  donation.status = newStatus;
  console.log(`[${role}] Transitioned donation ${donation.id} to ${newStatus}`);
}

function renderMatchFeed() {
  const feed = document.getElementById("matchFeed");
  if (offers.length === 0) {
    feed.innerHTML = "<p>No offers right now. Check back soon.</p>";
    return;
  }
  feed.innerHTML = offers
    .map(
      (d) => `
    <div class="card">
      <h3>${d.items}</h3>
      <p>Weight: ${d.weightKg} kg</p>
      <p>Expires: ${d.expiresAt}</p>
      <p>Status: <strong>${d.status}</strong></p>
      <button onclick="acceptOffer('${d.id}')">Accept</button>
      <button onclick="declineOffer('${d.id}')">Decline</button>
    </div>
  `,
    )
    .join("");
}

function acceptOffer(donationId) {
  const d = offers.find((o) => o.id === donationId);
  if (!d) return;
  transitionDonation(d, DonationStatus.MATCHED, "Recipient");
  offers = offers.filter((o) => o.id !== donationId);
  accepted.push(d);
  renderMatchFeed();
  renderActiveDeliveries();
}

function declineOffer(donationId) {
  offers = offers.filter((o) => o.id !== donationId);
  renderMatchFeed();
}
function renderActiveDeliveries() {
  const container = document.getElementById("activeDeliveries");
  if (accepted.length === 0) {
    container.innerHTML = "<p>No active deliveries.</p>";
    return;
  }
  container.innerHTML = accepted
    .map(
      (d) => `
    <div class="card status-${d.status.toLowerCase()}">
      <h3>${d.items}</h3>
      <div class="progress-bar">
        ${["ACCEPTED", "ASSIGNED", "PICKED_UP", "EN_ROUTE", "DELIVERED"]
          .map(
            (s) =>
              `<span class="${d.status === s ? "active" : ""}">${s}</span>`,
          )
          .join("")}
      </div>
    </div>
  `,
    )
    .join("");
}
function moveToHistory(donationId) {
  const d = accepted.find((a) => a.id === donationId);
  if (!d) return;
  accepted = accepted.filter((a) => a.id !== donationId);
  history.push({ ...d, completedAt: new Date().toISOString() });
  renderActiveDeliveries();
  renderHistory();
}

function renderHistory() {
  const container = document.getElementById("receiptHistory");
  container.innerHTML =
    history.length === 0
      ? "<p>No past deliveries yet.</p>"
      : history
          .map(
            (d) => `
      <div class="card">
        <strong>${d.items}</strong> — ${d.weightKg} kg<br>
        Delivered: ${d.completedAt}
      </div>
    `,
          )
          .join("");
}

export {
  acceptOffer,
  declineOffer,
  moveToHistory,
  renderMatchFeed,
  renderActiveDeliveries,
  renderHistory,
};
