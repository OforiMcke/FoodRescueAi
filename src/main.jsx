import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
//import AuthShell from "./auth/AuthShell.jsx";
import RootContainer from "./RootContainer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RootContainer />
  </StrictMode>,
);
