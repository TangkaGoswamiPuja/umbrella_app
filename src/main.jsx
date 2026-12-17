import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ModeProvider } from "./theme/ModeProvider";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { SceneProvider } from "./scene/SceneProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ModeProvider>
      <LanguageProvider>
        <SceneProvider>
          <App />
        </SceneProvider>
      </LanguageProvider>
    </ModeProvider>
  </StrictMode>,
);
