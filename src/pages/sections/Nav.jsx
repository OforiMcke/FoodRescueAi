import { useState } from "react";

export const Nav = ({ logo, onGetStarted }) => {
  const [activeSection, setActiveSection] = useState("Platform");

  const navItems = [
    { label: "Platform", href: "#Platform" },
    { label: "Services", href: "#AdditionalServices" },
    { label: "Network", href: "#Explore" },
    { label: "About Us", href: "#AboutUs" },
  ];

  return (
    <nav className="nav-bar">
      <div className="container nav-container">
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={logo}
            alt="Logo"
            className="nav-logo"
            style={{
              height: "150px",
              marginRight: "12px",
              objectFit: "contain",
            }}
          />

          <div className="nav-links">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link ${activeSection === item.label ? "active" : ""}`}
                onClick={() => setActiveSection(item.label)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: "16px", alignItems: "right" }}>
          <button
            className="nav-link"
            onClick={() => onGetStarted()}
            style={{
              border: "none",
              background: "none",
              fontWeight: 400,
              cursor: "pointer",
            }}
          >
            Sign In
          </button>
          <button className="btn btn-primary" onClick={() => onGetStarted()}>
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};
