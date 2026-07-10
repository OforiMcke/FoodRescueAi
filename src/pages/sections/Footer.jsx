export const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div>
        <div className="about-card-title">Food Redistribution AI System</div>
        <p style={{ color: "white" }}>© 2026 Food Redistribution AI System.</p>
      </div>
      <div className="footer-links-grid">
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: "16px" }}>Quick Links</h4>
          <ul className="footer-list">
            {["Privacy Policy", "Terms of Service"].map((l, i) => (
              <li key={i}>
                <a href="#">{l}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </footer>
);
