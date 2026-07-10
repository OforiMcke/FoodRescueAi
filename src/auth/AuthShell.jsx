import { createContext, useState } from "react";
import { useAuth } from "./useAuth.js";
import { UserRole } from "../core/enums.js";
import App from "../App.jsx";
import DonorHome from "../pages/donor/DonorHome.jsx";
import RecipientHome from "../pages/recipient/RecipientHome.jsx";
import VolunteerHome from "../pages/volunteer/VolunteerHome.jsx";
import logo from "../../src/logo.png";
import "./AuthShell.css";

const DEMO_ACCOUNTS = [
  { role: "Admin", email: "admin@foodrescue.com" },
  { role: "Donor", email: "donor@foodrescue.com" },
  { role: "Recipient", email: "recipient@foodrescue.com" },
  { role: "Volunteer", email: "volunteer@foodrescue.com" },
];

const AuthshellContext = createContext();

const AuthshellProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const loginAsDemo = (roleName) => {
    const account = DEMO_ACCOUNTS.find((a) => a.role === roleName);
    if (account) {
      setUser({ ...account, name: `Demo ${roleName}` });
      console.log(`Logged in as ${roleName}`);
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthshellContext.Provider value={{ user, loginAsDemo, logout }}>
      {children}
    </AuthshellContext.Provider>
  );
};

export { AuthshellContext, AuthshellProvider };

export default function AuthShell({ initialEmail = "" }) {
  const { user, login, logout, error } = useAuth();
  const [email, setEmail] = useState(initialEmail);

  const handleLogin = () => login(email);
  const handleKey = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  // UNAUTHENTICATED LAYER
  if (!user) {
    return (
      <div className="auth-page-wrapper">
        <div className="auth-container">
          <div className="auth-graphic-side">
            <div className="auth-logo-badge">
              <img src={logo} alt="Logo" className="auth-mini-logo" />
            </div>
          </div>

          <div className="auth-form-side">
            <div className="auth-form-header">
              <h2>Login</h2>
            </div>

            <div className="auth-form-body">
              <div className="auth-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKey}
                  autoFocus
                />
              </div>

              {error && <p className="auth-error-msg">{error}</p>}

              <button className="auth-submit-btn" onClick={handleLogin}>
                Login
              </button>
            </div>

            <div className="auth-demo-section">
              <p className="demo-title">Demo Accounts</p>
              <div className="demo-grid">
                {DEMO_ACCOUNTS.map((a) => (
                  <button
                    key={a.role}
                    className="demo-chip"
                    onClick={() => login(a.email)}
                  >
                    <span>{a.role}</span> →
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED NAVBAR LAYER
  const renderTopBar = () => (
    <div className="vit">
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span
          style={{
            color: "var(--green-mid)",
            fontWeight: 700,
            fontSize: "16px",
          }}
        >
          Food Redistribution AI System
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span
          style={{
            color: "var(--grey-600)",
            fontSize: "13px",
            fontWeight: 500,
          }}
        >
          User
        </span>
        <span className="spa">{user.role}</span>
        <button
          className="btn-ghost btn-sm"
          onClick={logout}
          style={{ fontSize: "12px" }}
        >
          Sign out
        </button>
      </div>
    </div>
  );

  // AUTHENTICATED WORKSPACE
  const renderSurface = () => {
    const activeRole = user.role?.toUpperCase();
    switch (activeRole) {
      case UserRole.ADMIN:
      case "ADMIN":
        return <App role={user.role} />;
      case UserRole.DONOR:
      case "DONOR":
        return <DonorHome user={user} />;
      case UserRole.RECIPIENT:
      case "RECIPIENT":
        return <RecipientHome user={user} />;
      case UserRole.VOLUNTEER:
      case "VOLUNTEER":
        return <VolunteerHome user={user} />;
      default:
        return <App role={user.role} />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--grey-50, #f9fafb)" }}>
      {renderTopBar()}
      <main>{renderSurface()}</main>
    </div>
  );
}
