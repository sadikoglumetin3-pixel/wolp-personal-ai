import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Portfolio } from "./Portfolio";
import "./portfolio.css";

const root = document.getElementById("portfolio-root");

if (!root) {
  throw new Error("Portföy uygulaması kök öğesi bulunamadı.");
}

createRoot(root).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>,
);
