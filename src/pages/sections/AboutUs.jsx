import { Target, Eye, Users, Heart } from "lucide-react";

export const AboutUs = () => {
  return (
    <section id="AboutUs" className="about-section">
      <div className="container about-container">
        <div className="about-header">
          <span className="about-card-title">Who We Are</span>
          <h2 className="about-main-title">Our Journey & Purpose</h2>
          <p className="about-subtitle">
            We connect available resources from different areas with the needs
            of people in local communities by using advanced technology and data
            processing.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon-box eco-box">
              <Target size={28} />
            </div>
            <h3 className="about-card-title">Our Mission</h3>
            <p className="about-card-text">
              To eliminate waste and combat world hunger by systematically
              routing commercial inventory surpluses directly to the communities
              that need them most.
            </p>
          </div>
          <div className="about-card">
            <div className="about-icon-box ai-box">
              <Eye size={28} />
            </div>
            <h3 className="about-card-title">Our Vision</h3>
            <p className="about-card-text">
              To build the global technology foundation for sustainability,
              creating a world where automated, zero-waste ecosystems ensure no
              community goes hungry.
            </p>
          </div>
        </div>
        <div className="about-culture-box">
          <div className="about-culture-left">
            <h4 className="about-culture-title">Driven by Impact</h4>
            <p className="about-culture-text">
              We design custom logistics networks that link food processors
              straight to ground couriers ensuring complete tracking
              transparency from start to finish.
            </p>
          </div>
          <div className="about-culture-right">
            <div className="culture-stat-node">
              <Users size={24} className="text-teal-icon" />
              <h5 className="culture-stat-heading">Empathetic</h5>
              <p className="culture-stat-sub">People Centric</p>
            </div>
            <div className="culture-stat-node">
              <Heart size={24} className="text-emerald-icon" />
              <h5 className="culture-stat-heading">Automated</h5>
              <p className="culture-stat-sub">High Integrity</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
