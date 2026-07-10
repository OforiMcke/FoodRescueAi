import { useState } from "react";

export default function DonorProfile({ user }) {
  const [profile, setProfile] = useState({
    organizationName: user?.name || "Green Supermarket",
    contactName: "Alex ",
    email: user?.email || "donor@foodrescue.com",
    phone: "(+233) 245-5678",
    address: "742 Evergreen, Logistics District",
    donorType: "Supermarket / Retailer",
    taxId: "XX-XXXXXXX",
    preferences: {
      acceptsPerishables: true,
      requiresRefrigeration: true,
      autoMatchVolunteers: true,
    },
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleChange = (setting) => {
    setProfile((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [setting]: !prev.preferences[setting],
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000); // Reset alert banner after 3s
  };

  return (
    <div
      style={{ maxWidth: "850px", margin: "0 auto", fontFamily: "sans-serif" }}
    >
      {/* Header Banner */}
      <div style={{ marginBottom: "24px" }}>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: "700",
            color: "var(--grey-800, #1f2937)",
            margin: 0,
          }}
        >
          Donor Profile Configuration
        </h1>
        <p
          style={{
            fontSize: "14px",
            color: "var(--grey-600, #4b5563)",
            marginTop: "4px",
          }}
        >
          Manage your organization credentials, handling compliance
          configurations, and AI logistical dispatch toggles.
        </p>
      </div>

      {isSaved && (
        <div
          style={{
            background: "#d1fae5",
            color: "#065f46",
            padding: "12px 16px",
            borderRadius: "6px",
            marginBottom: "20px",
            fontSize: "14px",
            fontWeight: "600",
            border: "1px solid #10b981",
          }}
        >
          ✓ Profile settings synchronized successfully with the Redistribution
          Core network.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "24px" }}
      >
        {/* ORGANIZATION METADATA */}
        <div
          style={{
            background: "white",
            padding: "24px",
            borderRadius: "8px",
            border: "1px solid var(--grey-200, #e5e7eb)",
          }}
        >
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "16px",
              color: "var(--green-dark, #065f46)",
              borderBottom: "1px solid #f3f4f6",
              paddingBottom: "8px",
            }}
          >
            Organization Details
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "var(--grey-600)",
                }}
              >
                Company / Entity Name
              </label>
              <input
                type="text"
                name="organizationName"
                value={profile.organizationName}
                onChange={handleInputChange}
                style={inputStyle}
                required
              />
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "var(--grey-600)",
                }}
              >
                Donor Category Type
              </label>
              <select
                name="donorType"
                value={profile.donorType}
                onChange={handleInputChange}
                style={inputStyle}
              >
                <option>Supermarket / Retailer</option>
                <option>Wholesale Distributor</option>
                <option>Restaurant / Hospitality</option>
                <option>Local Farm / Agriculture</option>
              </select>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "var(--grey-600)",
                }}
              >
                Primary Contact Agent
              </label>
              <input
                type="text"
                name="contactName"
                value={profile.contactName}
                onChange={handleInputChange}
                style={inputStyle}
                required
              />
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "var(--grey-600)",
                }}
              >
                Tax/Exemption ID (EIN)
              </label>
              <input
                type="text"
                name="taxId"
                value={profile.taxId}
                onChange={handleInputChange}
                style={inputStyle}
                placeholder="XX-XXXXXXX"
              />
            </div>
          </div>
        </div>

        {/*LOGISTICS & COMMS */}
        <div
          style={{
            background: "white",
            padding: "24px",
            borderRadius: "8px",
            border: "1px solid var(--grey-200, #e5e7eb)",
          }}
        >
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "16px",
              color: "var(--green-dark, #065f46)",
              borderBottom: "1px solid #f3f4f6",
              paddingBottom: "8px",
            }}
          >
            Logistical Routing Contact
          </h2>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: "6px" }}
              >
                <label
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "var(--grey-600)",
                  }}
                >
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  disabled
                  style={{
                    ...inputStyle,
                    background: "#f9fafb",
                    cursor: "not-allowed",
                  }}
                />
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "6px" }}
              >
                <label
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    color: "var(--grey-600)",
                  }}
                >
                  Dispatch Phone Line
                </label>
                <input
                  type="text"
                  name="phone"
                  value={profile.phone}
                  onChange={handleInputChange}
                  style={inputStyle}
                  required
                />
              </div>
            </div>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "6px" }}
            >
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: "var(--grey-600)",
                }}
              >
                Physical Pickup Location Address
              </label>
              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleInputChange}
                style={inputStyle}
                required
              />
            </div>
          </div>
        </div>

        {/* AI DISPATCH PREFERENCES */}
        <div
          style={{
            background: "white",
            padding: "24px",
            borderRadius: "8px",
            border: "1px solid var(--grey-200, #e5e7eb)",
          }}
        >
          <h2
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "16px",
              color: "var(--green-dark, #065f46)",
              borderBottom: "1px solid #f3f4f6",
              paddingBottom: "8px",
            }}
          >
            Logistical Infrastructure Requirements
          </h2>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <div style={toggleRowStyle}>
              <div>
                <strong style={{ fontSize: "14px", color: "#111827" }}>
                  Surplus Contains Perishables
                </strong>
                <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                  Flag entries to auto-alert fast-action cold chain transit
                  volunteers.
                </p>
              </div>
              <input
                type="checkbox"
                checked={profile.preferences.acceptsPerishables}
                onChange={() => handleToggleChange("acceptsPerishables")}
                style={checkboxStyle}
              />
            </div>

            <div style={toggleRowStyle}>
              <div>
                <strong style={{ fontSize: "14px", color: "#111827" }}>
                  Requires Cold Chain Storage (Refrigeration)
                </strong>
                <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                  Routes alerts exclusively to drivers equipped with insulated
                  coolers/reefer units.
                </p>
              </div>
              <input
                type="checkbox"
                checked={profile.preferences.requiresRefrigeration}
                onChange={() => handleToggleChange("requiresRefrigeration")}
                style={checkboxStyle}
              />
            </div>

            <div style={toggleRowStyle}>
              <div>
                <strong style={{ fontSize: "14px", color: "#111827" }}>
                  Automated Volunteer Matching Engine Activation
                </strong>
                <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>
                  Allows AI system to ping local couriers the split-second
                  inventory goes active.
                </p>
              </div>
              <input
                type="checkbox"
                checked={profile.preferences.autoMatchVolunteers}
                onChange={() => handleToggleChange("autoMatchVolunteers")}
                style={checkboxStyle}
              />
            </div>
          </div>
        </div>

        {/* Submit Actions Button block */}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            type="submit"
            className="btn-primary"
            style={{
              padding: "12px 28px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Save Profile Configurations
          </button>
        </div>
      </form>
    </div>
  );
}

// Inline component CSS styles for clean sandboxed UI compilation
const inputStyle = {
  padding: "10px 12px",
  borderRadius: "6px",
  border: "1px solid var(--grey-300, #d1d5db)",
  fontSize: "14px",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
};

const toggleRowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px",
  background: "#f9fafb",
  borderRadius: "6px",
  border: "1px solid #f3f4f6",
};

const checkboxStyle = {
  width: "18px",
  height: "18px",
  cursor: "pointer",
  accentColor: "var(--green-mid, #10b981)",
};
