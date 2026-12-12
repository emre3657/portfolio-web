import { Routes, Route } from "react-router";
import { HomePage } from "./pages/home/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ReadingAssistantSupportPage } from "./pages/ReadingAssistantSupportPage";
import { ReadingAssistantPrivacyPage } from "./pages/ReadingAssistantPrivacyPage";
import { ReadingAssistantTermsPage } from "./pages/ReadingAssistantTermsPage";
import { ApiStatusProvider } from "./context/ApiStatusContext";
import "./App.css";

function App() {
  return (
    <ApiStatusProvider>
      <Routes>
        <Route index element={<HomePage />} />
        <Route
          path="/okuma-asistani/destek"
          element={<ReadingAssistantSupportPage />}
        />
        <Route
          path="/okuma-asistani/gizlilik"
          element={<ReadingAssistantPrivacyPage />}
        />
        <Route
          path="/okuma-asistani/kullanim-kosullari"
          element={<ReadingAssistantTermsPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ApiStatusProvider>
  );
}

export default App;
