import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import CommonContext from "./Context/CommonContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CommonContext>
      <App />
    </CommonContext>
  </StrictMode>
);