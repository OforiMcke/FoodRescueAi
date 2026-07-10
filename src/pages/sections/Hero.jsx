export const Hero = ({ forwardRef, onGetStarted }) => (
  <section id="Platform" className="hero" ref={forwardRef}>
    <div className="container">
      <h1 className="hero-title">
        Intelligent Logistics for Zero-Waste Communities
      </h1>
      <p className="hero-sub">
        Connecting food donors, regional volunteers, and local distribution hubs
        using real-time resource matching algorithms.
      </p>
      <div className="hero-actions">
        <button
          className="btn btn-primary btn-hero-lg"
          onClick={() => onGetStarted()}
        >
          Access Admin Console
        </button>
      </div>
    </div>
  </section>
);
