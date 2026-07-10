// src/core/engine.js
import {
  Company,
  Branch,
  User,
  Donor,
  Recipient,
  Volunteer,
  Donation,
  Match,
  Route,
} from "./models.js";
import { getEvents } from "./eventStore.js";
import { getAllowedTransitions } from "./stateMachine.js";

class Engine {
  constructor() {
    this.companies = [];
    this.branches = [];
    this.users = [];
    this.donors = [];
    this.recipients = [];
    this.volunteers = [];
    this.donations = [];
    this.matches = [];
    this.routes = [];
  }
  // Private helpers
  #nextId(prefix) {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  }
  //Companies
  createCompany({ name }) {
    const c = new Company({ id: this.#nextId("co"), name });
    this.companies.push(c);
    return c;
  }

  // Branches
  createBranch({ companyId, name, address }) {
    const b = new Branch({ id: this.#nextId("br"), companyId, name, address });
    this.branches.push(b);
    return b;
  }

  // Users
  createUser({ name, email, role, branchId }) {
    const u = new User({ id: this.#nextId("us"), name, email, role, branchId });
    this.users.push(u);
    return u;
  }

  //  Donors
  createDonor({ name, branchId, contactEmail }) {
    const d = new Donor({
      id: this.#nextId("do"),
      name,
      branchId,
      contactEmail,
    });
    this.donors.push(d);
    return d;
  }

  // Recipients
  createRecipient({ name, branchId, dietaryRestrictions = [] }) {
    const r = new Recipient({
      id: this.#nextId("re"),
      name,
      branchId,
      dietaryRestrictions,
    });
    this.recipients.push(r);
    return r;
  }

  // Volunteers
  createVolunteer({ name, branchId, available = true }) {
    const v = new Volunteer({
      id: this.#nextId("vo"),
      name,
      branchId,
      available,
    });
    this.volunteers.push(v);
    return v;
  }
  getAvailableVolunteers() {
    return this.volunteers.filter((v) => v.available);
  }
  //  Donations
  createDonation({
    donorId,
    branchId,
    items,
    weightKg = 0,
    expiresAt,
    source = "admin",
  }) {
    const d = new Donation({
      id: this.#nextId("don"),
      donorId,
      branchId,
      items,
      weightKg,
      expiresAt,
      source,
    });
    this.donations.push(d);
    return d;
  }
  transitionDonation(donationId, newStatus, meta = {}) {
    const d = this.donations.find((x) => x.id === donationId);
    if (!d) throw new Error(`Donation ${donationId} not found`);
    d.transition(newStatus, meta);
    return d;
  }
  getDonationsByStatus(status) {
    return this.donations.filter((d) => d.status === status);
  }
  getDonationsByDonor(donorId) {
    return this.donations.filter((d) => d.donorId === donorId);
  }
  getDonationsByVolunteer(volunteerId) {
    return this.donations.filter((d) => d.volunteerId === volunteerId);
  }
  getDonationsByRecipient(recipientId) {
    return this.matches
      .filter((m) => m.recipientId === recipientId)
      .map((m) => this.donations.find((d) => d.id === m.donationId))
      .filter(Boolean);
  }
  // Matches
  createMatch({ donationId, recipientId, volunteerId }) {
    const m = new Match({
      id: this.#nextId("ma"),
      donationId,
      recipientId,
      volunteerId,
    });
    this.matches.push(m);
    // Attach IDs to the donation for easy lookup
    const donation = this.donations.find((d) => d.id === donationId);
    if (donation) {
      donation.recipientId = recipientId;
      donation.volunteerId = volunteerId;
    }
    // Mark volunteer as busy
    const volunteer = this.volunteers.find((v) => v.id === volunteerId);
    if (volunteer) volunteer.available = false;
    return m;
  }
  // Routes
  createRoute({ matchId, stops }) {
    const r = new Route({ id: this.#nextId("ro"), matchId, stops });
    this.routes.push(r);
    return r;
  }
  // Queries
  getEventLog() {
    return getEvents();
  }
  getAllowedTransitions(status) {
    return getAllowedTransitions(status);
  }
  // Stats
  getStats() {
    const delivered = this.donations.filter((d) => d.status === "DELIVERED");
    const totalKg = delivered.reduce((sum, d) => sum + (d.weightKg || 0), 0);
    return {
      totalDonors: this.donors.length,
      totalRecipients: this.recipients.length,
      totalVolunteers: this.volunteers.length,
      totalDonations: this.donations.length,
      delivered: delivered.length,
      totalKg: parseFloat(totalKg.toFixed(1)),
      meals: Math.floor(totalKg / 0.4),
    };
  }
}

const engine = new Engine();
export default engine;
