import { ShieldCheck, Zap, BarChart3 } from "lucide-react";

const servicesData = [
  {
    title: "Real-time Tax Incentives",
    desc: "Instantly calculate corporate tax write-offs for surplus food donations compliance.",
    icon: BarChart3,
  },
  {
    title: "AI Route Optimization",
    desc: "Multi-agent matching logic that connects courier availability with pickup windows.",
    icon: Zap,
  },
  {
    title: "Regulatory Compliance",
    desc: "Automated tracking logs ensuring health and safety standards are met at every node.",
    icon: ShieldCheck,
  },
];

export const AdditionalServices = () => {
  return (
    <section
      id="AdditionalServices"
      className="section-dark"
      style={{ padding: "80px 0" }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          gap: "40px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div className="services-content" style={{ flex: "1 1 400px" }}>
          <h2 className="section-title" style={{ marginBottom: "16px" }}>
            Beyond Basic Logistics
          </h2>
          <p
            style={{
              color: "var(--on-surface-variant)",
              marginBottom: "32px",
              fontSize: "16px",
            }}
          >
            Our platform provides advanced toolsets built directly into the
            ecosystem to maximize efficiency, scale redistribution networks, and
            guarantee compliance.
          </p>

          <div
            className="services-list"
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            {servicesData.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      padding: "8px",
                      background: "rgba(255,255,255,0.05)",
                      borderRadius: "8px",
                    }}
                  >
                    <Icon size={20} style={{ color: "var(--eco-emerald)" }} />
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: "18px",
                        marginBottom: "4px",
                        fontWeight: "600",
                      }}
                    >
                      {service.title}
                    </h4>
                    <p
                      style={{
                        color: "var(--on-surface-variant)",
                        fontSize: "14px",
                      }}
                    >
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="services-visuals" style={{ flex: "1 1 500px" }}>
          <div className="hero-images">
            <div
              className="hero-img-card"
              style={{
                backgroundImage:
                  "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_0jwuz766T9TY4Z5OWy4fUVN2HF3JPes6zQmG63WSmFcAXVz4KboZI3E&s=10')",
              }}
            ></div>
            <div
              className="hero-img-card tall"
              style={{
                backgroundImage:
                  "url('https://images.squarespace-cdn.com/content/v1/611b3a86fb6a226aadffcf79/6873585e-8c0e-4485-a8e0-0c42bdc9cf78/food+and+grocery+delivery+service.png')",
              }}
            ></div>
            <div
              className="hero-img-card"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCT_osfuqhDizJiw_YM2JQUHkzmUX48-Z_5BLaVpHVIH_bBpFVUpksI4WTOxEsS45wphgl_DdCnfd1koGz7J19ihUWN6jKTx0UIcnU9LzYARnLi3ca0EnSgxO9yzAE_ZattUxlmdaN9dsgT697RHiIIuI_SgqCEFpvWE1xZc09Iae9-DJ5PnM2WD61nwg7gu-oc9RK_qpwI6b9tG2A4jOrNnGAi5AfuqtBusTebx-7Sh_BOQHApp6F3U_ZhOy_qDLny36Im_47JpE4')",
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};
