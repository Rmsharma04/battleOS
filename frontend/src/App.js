import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AppShell } from "@/components/layout/AppShell";
import { AuthShell } from "@/components/layout/AuthShell";

import LoginPage from "@/pages/Login";
import AdminDashboardPage from "@/pages/AdminDashboard";
import RegistrationDeskPage from "@/pages/RegistrationDesk";
import EmceePage from "@/pages/Emcee";
import JudgePage from "@/pages/Judge";
import ResultsPage from "@/pages/Results";
import SettingsPage from "@/pages/Settings";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public auth flow */}
            <Route element={<AuthShell />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>

            {/* Authenticated operational shell */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppShell />}>
                <Route element={<ProtectedRoute roles={["admin"]} />}>
                  <Route path="/admin" element={<AdminDashboardPage />} />
                </Route>
                <Route element={<ProtectedRoute roles={["registration"]} />}>
                  <Route path="/registration" element={<RegistrationDeskPage />} />
                </Route>
                <Route element={<ProtectedRoute roles={["judge"]} />}>
                  <Route path="/judge" element={<JudgePage />} />
                </Route>
                <Route element={<ProtectedRoute roles={["emcee"]} />}>
                  <Route path="/emcee" element={<EmceePage />} />
                </Route>
                {/* Settings is available to every signed-in role */}
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
            </Route>

            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
