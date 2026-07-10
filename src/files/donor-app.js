const donations = [];
const STATUS = {
  MANUAL_LOG: "Manual Log",
  DELIVERED: "Delivered",
};

export function renderDonorApp() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <h1>Log Surplus Food</h1>
    <section>
      <h2>New Donation</h2>
      <input id="donorName" placeholder="Your name / org" />
      <input id="items" placeholder="Item description" />
      <input id="weightKg" placeholder="Weight (kg)" type="number" />
      <input id="expiresAt" type="datetime-local" />
      <button onclick="submitDonation()">Log Surplus</button>
    </section>

    <section>
      <h2>My Donations</h2>
      <table id="donationTable">
        <thead>
          <tr>
            <th>Items</th>
            <th>Weight</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="donationRows"></tbody>
      </table>
    </section>

    <section>
      <h2>Impact</h2>
      <p>KG Diverted: <strong id="kgTotal">0</strong></p>
      <p>Meals Enabled: <strong id="mealsTotal">0</strong></p>
    </section>
  `;

  refreshTable();
  refreshStats();
}
export function submitDonation() {
  const donorName = document.getElementById("donorName").value.trim();
  const items = document.getElementById("items").value.trim();
  const weightKg = parseFloat(document.getElementById("weightKg").value);
  const expiresAt = document.getElementById("expiresAt").value;
  if (!donorName || !items || isNaN(weightKg)) {
    alert("Please fill in all required fields.");
    return;
  }
  const donation = {
    id: `don-${Date.now()}`,
    donorName,
    items,
    weightKg,
    expiresAt,
    status: STATUS.MANUAL_LOG,
  };
  donations.push(donation);
  createRecord(donation);
  (refreshTable(), refreshStats());
}

function createRecord(donation) {
  return donation;
}

function refreshTable() {
  const tbody = document.getElementById("donationRows");
  tbody.innerHTML = donations
    .map(
      (d) => `
    <tr>
      <td>${d.items}</td>
      <td>${d.weightKg}</td>
      <td>${d.status}</td>
      <td>${
        d.status === STATUS.DELIVERED
          ? `<button onClick="generateCompliancePDF('${d.id}')">Download PDF</button>`
          : "Pending..."
      }</td>
    </tr>`,
    )
    .join("");
}

function refreshStats() {
  const delivered = donations.filter((d) => d.status === STATUS.DELIVERED);
  const kgTotal = delivered.reduce(
    (sum, d) => sum + (Number(d.weightKg) || 0),
    0,
  );
  document.getElementById("kgTotal").textContent = kgTotal;
  document.getElementById("mealsTotal").textContent = Math.round(kgTotal / 0.4);
}
renderDonorApp();
window.submitDonation = submitDonation;
