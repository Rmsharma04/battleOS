import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { AuthShell } from "@/components/layout/AuthShell";

import LoginPage from "@/pages/Login";
import RegistrationPage from "@/pages/Registration";
import AdminDashboardPage from "@/pages/AdminDashboard";
import EmceePage from "@/pages/Emcee";
import JudgePage from "@/pages/Judge";
import ResultsPage from "@/pages/Results";
import SettingsPage from "@/pages/Settings";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Auth flow — minimal chrome, no bottom nav */}
          <Route element={<AuthShell />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/registration" element={<RegistrationPage />} />
          </Route>

          {/* Operational shell — top bar + 5-tab bottom nav */}
          <Route element={<AppShell />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/emcee" element={<EmceePage />} />
            <Route path="/judge" element={<JudgePage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          {/* Default landing → login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
