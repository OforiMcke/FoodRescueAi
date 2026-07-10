
import { appendEvent } from "./eventStore.js";
import { EventType, DonationStatus } from "./enums.js";
import { canTransition } from "./stateMachine.js";

class Company {
  constructor({ id, name }) {
    this.id = id;
    this.name = name;
  }
}

class Branch {
  constructor({ id, companyId, name, address }) {
    this.id = id;
    this.companyId = companyId;
    this.name = name;
    this.address = address;
  }
}

class User {
  constructor({ id, name, email, role, branchId }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
    this.branchId = branchId;
    appendEvent(EventType.USER_CREATED, { entityId: id, name, role });
  }
}

class Donor {
  constructor({ id, name, branchId, contactEmail }) {
    this.id = id;
    this.name = name;
    this.branchId = branchId;
    this.contactEmail = contactEmail;
  }
}

class Recipient {
  constructor({ id, name, branchId, dietaryRestrictions = [] }) {
    this.id = id;
    this.name = name;
    this.branchId = branchId;
    this.dietaryRestrictions = dietaryRestrictions;
  }
}

class Volunteer {
  constructor({ id, name, branchId, available = true }) {
    this.id = id;
    this.name = name;
    this.branchId = branchId;
    this.available = available;
  }
}

class Donation {
  constructor({
    id,
    donorId,
    branchId,
    items,
    weightKg = 0,
    expiresAt,
    source = "admin",
  }) {
    this.id = id;
    this.donorId = donorId;
    this.branchId = branchId;
    this.items = items;
    this.weightKg = weightKg;
    this.expiresAt = expiresAt;
    this.source = source; // 'admin' | 'donor'
    this.status =
      source === "donor" ? DonationStatus.MANUAL_LOG : DonationStatus.PREDICTED;
    this.events = []; // compliance chain-of-custody
    appendEvent(EventType.DONATION_CREATED, {
      entityId: id,
      donorId,
      items,
      source,
    });
  }

  transition(newStatus, meta = {}) {
    if (!canTransition(this.status, newStatus)) {
      throw new Error(`Cannot move from ${this.status} to ${newStatus}`);
    }
    const prev = this.status;
    this.status = newStatus;

    // Append to chain-of-custody
    this.events.push({
      type: "STATUS_CHANGE",
      from: prev,
      to: newStatus,
      timestamp: meta.timestamp || new Date().toISOString(),
      actor: meta.actor || "system",
      photo: meta.photo || null,
      reason: meta.reason || null,
    });

    appendEvent(EventType.DONATION_STATUS_CHANGED, {
      entityId: this.id,
      from: prev,
      to: newStatus,
      ...meta,
    });
  }
}

class Match {
  constructor({ id, donationId, recipientId, volunteerId }) {
    this.id = id;
    this.donationId = donationId;
    this.recipientId = recipientId;
    this.volunteerId = volunteerId;
    appendEvent(EventType.MATCH_CREATED, {
      entityId: id,
      donationId,
      recipientId,
      volunteerId,
    });
  }
}

class Route {
  constructor({ id, matchId, stops = [] }) {
    this.id = id;
    this.matchId = matchId;
    this.stops = stops;
  }
}

export {
  Company,
  Branch,
  User,
  Donor,
  Recipient,
  Volunteer,
  Donation,
  Match,
  Route,
};
