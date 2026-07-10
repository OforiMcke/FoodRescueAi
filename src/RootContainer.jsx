import { useState } from "react";
import AuthShell from "./auth/AuthShell.jsx";
import LandingPage from "./pages/LandingPage.jsx";

export default function RootContainer() {
  const [consoleConfig, setConsoleConfig] = useState(null);

  if (!consoleConfig) {
    return (
      <LandingPage
        onGetStarted={(email = "") => setConsoleConfig({ initialEmail: email })}
      />
    );
  }

  return (
    <AuthShell
      key={consoleConfig.initialEmail}
      onBackToLandingPage={() => setConsoleConfig(null)}
    />
  );
}
