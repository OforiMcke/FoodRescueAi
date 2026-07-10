import { STATUS } from "../core/complianceEngine.js";
import { transitionDonation } from "../core/complianceEngine.js";
let availableJobs = [];
let activeJob = null;

function renderJobFeed() {
  const feed = document.getElementById("jobFeed");
  feed.innerHTML = availableJobs
    .map(
      (job) => `
    <div class="job-card">
      <h3>${job.items}</h3>
      <p>Pickup: ${job.pickupAddress}</p>
      <p>Dropoff: ${job.dropoffAddress}</p>
      <p>Weight: ${job.weightKg} kg</p>
      <p>Expires: ${job.expiresAt}</p>
      <button onclick="acceptJob('${job.id}')">Accept Job</button>
      <button onclick="declineJob('${job.id}')">Decline</button>
    </div>
  `,
    )
    .join("");
}

function acceptJob(jobId) {
  const job = availableJobs.find((j) => j.id === jobId);
  if (!job || activeJob) {
    alert("You already have an active job.");
    return;
  }
  activeJob = job;
  availableJobs = availableJobs.filter((j) => j.id !== jobId);
  transitionDonation(job, STATUS.PICKED_UP, "Volunteer");
  renderJobFeed();
  renderActiveJob();
}
async function startCamera(videoElementId) {
  const video = document.getElementById(videoElementId);
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
  } catch (err) {
    alert("Camera access denied: " + err.message);
  }
}

function capturePhoto(videoElementId, canvasElementId) {
  const video = document.getElementById(videoElementId);
  const canvas = document.getElementById(canvasElementId);
  const ctx = canvas.getContext("2d");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0);
  const dataUrl = canvas.toDataURL("image/jpeg");
  return dataUrl;
}

function markPickup() {
  if (!activeJob) return;
  const photoUrl = capturePhoto("pickupVideo", "pickupCanvas");
  attachPhoto(activeJob.id, photoUrl, "Pickup Photo");
  transitionDonation(
    activeJob,
    STATUS.EN_ROUTE,
    "Volunteer",
    "Pickup confirmed",
  );
  renderActiveJob();
}

function attachPhoto(donationId, dataUrl, label) {
  try {
    if (activeJob && activeJob.id === donationId) {
      activeJob.photos = activeJob.photos || [];
      activeJob.photos.push({
        label,
        dataUrl,
        takenAt: new Date().toISOString(),
      });
    }
    console.log(`attachPhoto: ${donationId} ${label}`);
  } catch (err) {
    console.error("attachPhoto error:", err);
  }
}

function renderActiveJob() {
  const container = document.getElementById("activeJob");
  if (!container) return;
  if (!activeJob) {
    container.innerHTML = `<p>No active job.</p>`;
    return;
  }
  container.innerHTML = `
    <div class="active-job-card">
      <h3>${activeJob.items}</h3>
      <p>Pickup: ${activeJob.pickupAddress}</p>
      <p>Dropoff: ${activeJob.dropoffAddress}</p>
      <p>Weight: ${activeJob.weightKg} kg</p>
      <p>Status: ${activeJob.status || "Assigned"}</p>
      <button onclick="startCamera('pickupVideo')">Start Camera</button>
      <button onclick="markPickup()">Mark Pickup</button>
    </div>
  `;
}
function renderRouteView() {
  const container = document.getElementById("routeView");
  if (!activeJob) {
    container.innerHTML = "&lt;p&gt;No active route.&lt;/p&gt;";
    return;
  }
  const stops = [
    {
      label: "Pickup",
      address: activeJob.pickupAddress,
      done: activeJob.status !== STATUS.ASSIGNED,
    },
    {
      label: "Dropoff",
      address: activeJob.dropoffAddress,
      done: activeJob.status === STATUS.DELIVERED,
    },
  ];
  container.innerHTML = ` <h2>Active
Route</h2>; <ol> ${stops
    .map(
      (stop) =>
        ` <li class="${
          stop.done ? "done" : "pending"
        }"> <strong>${stop.label}</strong> — ${stop.address} ${
          stop.done ? "3" : ""
        } </li> `,
    )
    .join("")} </ol> <button onclick="markDelivery()"&gt;Mark
Delivered&lt;/button&gt; `;
}
export { acceptJob, startCamera, markPickup, renderRouteView };
