import { useState } from "react";
import { UserRole } from "../core/enums.js";

const MOCK_USERS = [
  {
    id: "u-admin",
    name: "Admin User",
    email: "admin@foodrescue.com",
    role: UserRole.ADMIN,
  },
  {
    id: "u-donor",
    name: "Donor User",
    email: "donor@foodrescue.com",
    role: UserRole.DONOR,
  },
  {
    id: "u-recipient",
    name: "Recipient User",
    email: "recipient@foodrescue.com",
    role: UserRole.RECIPIENT,
  },
  {
    id: "u-volunteer",
    name: "Volunteer User",
    email: "volunteer@foodrescue.com",
    role: UserRole.VOLUNTEER,
  },
];

export function useAuth() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const login = (email) => {
    const found = MOCK_USERS.find(
      (u) => u.email === email.trim().toLowerCase(),
    );
    if (found) {
      setUser(found);
      setError("");
      return true;
    } else {
      setError("No account found for that email.");
      return false;
    }
  };

  const logout = () => setUser(null);

  return { user, login, logout, error };
}
