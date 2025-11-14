import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./pages/Home";
import { FilmsProvider } from "./contexts/FilmsContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FilmsProvider>
      <Home />
    </FilmsProvider>
  </StrictMode>
);
