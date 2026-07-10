import { HeartHandshake, Building2, Truck } from "lucide-react";

const portalsData = [
  {
    title: "Donors Portal",
    icon: HeartHandshake,
    color: "var(--eco-emerald)",
    bg: "rgba(16, 185, 129, 0.1)",
    email: "donor@foodrescue.com",
    desc: "Instantly register surplus inventory, set expiration windows, and schedule warehouse donation pickups.",
  },
  {
    title: "Recipients Portal",
    icon: Building2,
    color: "var(--ai-indigo)",
    bg: "rgba(32, 33, 53, 0.1)",
    email: "recipient@foodrescue.com",
    desc: "Request localized nutritional supplies, check matching allocation statuses, and manage intake drops.",
  },
  {
    title: "Volunteers Portal",
    icon: Truck,
    color: "var(--tech-teal)",
    bg: "rgba(13, 148, 136, 0.1)",
    email: "volunteer@foodrescue.com",
    desc: "Accept local distribution routing assignments, update delivery drop-off tracking, and log hours.",
  },
];

export const Portals = ({ onGetStarted }) => (
  <section id="Explore" className="section-light">
    <div className="container">
      <div className="section-header">
        <h2 className="section-title">Explore Demo Accounts</h2>
      </div>
      <div className="portal-grid">
        {portalsData.map((p, i) => {
          const IconComponent = p.icon;

          return (
            <div className="portal-card" key={i}>
              <div
                className="icon-box"
                style={{
                  background: p.bg,
                  color: p.color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {IconComponent && <IconComponent size={24} />}
              </div>
              <h3 style={{ fontSize: "24px", marginBottom: "16px" }}>
                {p.title}
              </h3>
              <p
                style={{
                  color: "var(--on-surface-variant)",
                  marginBottom: "24px",
                  flexGrow: 1,
                }}
              >
                {p.desc}
              </p>

              <button
                className="btn"
                onClick={() => onGetStarted(p.email)}
                style={{ background: p.color, color: "white", width: "100%" }}
              >
                Launch Demo →
              </button>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);
