import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Ignore missing type declarations for CSS side-effect import
// @ts-ignore: Cannot find module or type declarations for './index.css'
import "./index.css";
import App from "./app/App";
import Providers from "./app/providers";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Providers>
      <App />
    </Providers>
  </StrictMode>
);