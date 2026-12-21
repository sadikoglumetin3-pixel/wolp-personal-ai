import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WolpApp } from "../components/WolpApp";
import "../app/globals.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Uygulama kök öğesi bulunamadı.");
}

createRoot(root).render(
  <StrictMode>
    <WolpApp />
  </StrictMode>,
);
