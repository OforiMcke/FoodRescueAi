import logo from "../../src/logo.png";
import "./Landing.css";

export default function LandingPage({ onGetStarted }) {
  const demoPortals = [
    /*{
      title: "Admin Portal",
      email: "admin@foodrescue.com",
      desc: "Manage logistics matching rules, audit system redistribution reports, and oversee regional distribution vectors.",
    },*/
    {
      title: "Donors Portal",
      email: "donor@foodrescue.com",
      desc: "Instantly register surplus inventory, set expiration windows, and schedule warehouse donation pickups.",
    },
    {
      title: "Recipients Portal",
      email: "recipient@foodrescue.com",
      desc: "Request localized nutritional supplies, check matching allocation statuses, and manage intake drops.",
    },
    {
      title: "Volunteers Portal",
      email: "volunteer@foodrescue.com",
      desc: "Accept local distribution routing assignments, update delivery drop-off tracking, and log hours.",
    },
  ];

  return (
    <div className="landing-page-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-brand">
          <img src={logo} alt="Logo" className="nav-logo" />
          <span className="nav-title">Food Redistribution AI Systems</span>
        </div>
        <button
          className="btn-primary nav-signin-btn"
          onClick={() => onGetStarted()}
        >
          Console Sign In
        </button>
      </nav>

      {/* HERO SECTION */}
      <header className="hero-section">
        <img src={logo} alt="Logo" className="hero-logo" />
        <div className="hero-content">
          <span className="badge">ACTIVE ENVIRONMENT</span>
          <h1 className="hero-title">
            Intelligent Logistics for Zero-Waste Communities
          </h1>
          <p className="hero-description">
            Connecting food donors, regional volunteers, and local distribution
            hubs using real-time resource matching algorithms.
          </p>
          <div className="hero-cta-wrapper">
            <button
              className="btn-primary hero-cta-btn"
              onClick={() => onGetStarted()}
            >
              Access Admin Console
            </button>
          </div>
        </div>
      </header>

      {/* SYSTEM PORTALS GRID WITH QUICK-LOGIN ACTION */}
      <section className="portals-section">
        <h2 className="portals-heading">Explore Demo Environment</h2>
        <div className="portals-grid">
          {demoPortals.map((portal, idx) => (
            <div key={idx} className="portal-card">
              <div>
                <h3 className="portal-title">{portal.title}</h3>
                <p className="portal-desc">{portal.desc}</p>
              </div>
              <button
                className="btn-ghost btn-sm portal-btn"
                onClick={() => onGetStarted(portal.email)}
              >
                Launch Demo →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Food Redistribution AI System. All rights reserved.</p>
      </footer>
    </div>
  );
}

<div className="hero-images">
  <div
    className="hero-img-card"
    style={{
      backgroundImage:
        "url('https://www.shutterstock.com/image-photo/group-volunteers-packing-food-donations-600w-2600532217.jpg')",
    }}
  ></div>
  <div
    className="hero-img-card tall"
    style={{
      backgroundImage:
        "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4I21jJVr-fkeI1N0cTKCny-iJBVSnSNngMA&s')",
    }}
  ></div>
  <div
    className="hero-img-card"
    style={{
      backgroundImage:
        "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCT_osfuqhDizJiw_YM2JQUHkzmUX48-Z_5BLaVpHVIH_bBpFVUpksI4WTOxEsS45wphgl_DdCnfd1koGz7J19ihUWN6jKTx0UIcnU9LzYARnLi3ca0EnSgxO9yzAE_ZattUxlmdaN9dsgT697RHiIIuI_SgqCEFpvWE1xZc09Iae9-DJ5PnM2WD61nwg7gu-oc9RK_qpwI6b9tG2A4jOrNnGAi5AfuqtBusTebx-7Sh_BOQHApp6F3U_ZhOy_qDLny36Im_47JpE4')",
    }}
  ></div>
</div>;
