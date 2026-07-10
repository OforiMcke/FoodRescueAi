import { useEffect, useRef } from "react";
import {
  Nav,
  Hero,
  AdditionalServices,
  Portals,
  Footer,
  AboutUs,
} from "./sections";
import logo from "../../src/logo.png";
import "./Landing.css";

export default function LandingPage({ onGetStarted }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        heroRef.current.style.backgroundPositionY = `${-(window.pageYOffset * 0.1)}px`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="landing-page-wrapper">
      <Nav logo={logo} onGetStarted={onGetStarted} />
      <main>
        <Hero logo={logo} forwardRef={heroRef} onGetStarted={onGetStarted} />
        <AdditionalServices />
        <Portals onGetStarted={onGetStarted} />
        <AboutUs />
      </main>
      <Footer />
    </div>
  );
}
