/*function renderAllDonations() {
  const container = document.getElementById("allDonations");
  const grouped = groupByStatus(allDonations);
  container.innerHTML = Object.entries(grouped)
    .map(
      ([status, list]) => `
    <section>
      <h3>${status} (${list.length})</h3>
      <table>
        <thead>
          <tr><th>ID</th><th>Donor</th><th>Items</th><th>Weight</th><th>Actions</th></tr>
        </thead>
        <tbody>
          ${list
            .map(
              (d) => `
            <tr>
              <td>${d.id}</td>
              <td>${d.donorName}</td>
              <td>${d.items}</td>
              <td>${d.weightKg} kg</td>
              <td>${renderAdminActions(d)}</td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    </section>
  `,
    )
    .join("");
}

function groupByStatus(donations) {
  return donations.reduce((acc, d) => {
    if (!acc[d.status]) acc[d.status] = [];
    acc[d.status].push(d);
    return acc;
  }, {});
}
function renderAssignmentTool() {
  const pendingDonations = allDonations.filter(
    (d) => d.status === STATUS.PENDING_MATCH,
  );
  const html = pendingDonations
    .map(
      (d) => `
    <div class="assign-card">
      <strong>${d.items}</strong> — ${d.weightKg} kg
      <label>Assign to Recipient:
        <select id="recipient-${d.id}">
          ${recipients.map((r) => `<option value="${r.id}">${r.name}</option>`).join("")}
        </select>
      </label>
      <label>Assign Volunteer:
        <select id="volunteer-${d.id}">
          ${volunteers.map((v) => `<option value="${v.id}">${v.name}</option>`).join("")}
        </select>
      </label>
      <button onclick="assignDonation('${d.id}')">Assign</button>
    </div>
  `,
    )
    .join("");
  document.getElementById("assignmentTool").innerHTML = html;
}

function assignDonation(donationId) {
  const d = allDonations.find((x) => x.id === donationId);
  const recipientId = document.getElementById(`recipient-${donationId}`).value;
  const volunteerId = document.getElementById(`volunteer-${donationId}`).value;
  d.recipientId = recipientId;
  d.volunteerId = volunteerId;
  transitionDonation(d, STATUS.OFFERED, "Admin");
  transitionDonation(d, STATUS.ACCEPTED, "Admin");
  transitionDonation(d, STATUS.ASSIGNED, "Admin");
  renderAllDonations();
  renderAssignmentTool();
}
function renderOverrideControls(donation) {
  const allowed = TRANSITIONS[donation.status] ?? [];
  if (allowed.length === 0) return "<em>Terminal state</em>";
  return allowed
    .map(
      (next) =>
        `<button class="override-btn" onclick="adminOverride('${donation.id}', '${next}')">Force to ${next}</button>`,
    )
    .join(" ");
}
function adminOverride(donationId, newStatus) {
  const d = allDonations.find((x) => x.id === donationId);
  if (!d) return;
  if (!confirm(`Force transition to ${newStatus}?`)) return;
  transitionDonation(d, newStatus, "Admin Override");
  renderAllDonations();
}*/
