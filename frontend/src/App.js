import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { EventProvider } from "@/contexts/EventContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AppShell } from "@/components/layout/AppShell";
import { AuthShell } from "@/components/layout/AuthShell";

import LoginPage from "@/pages/Login";
import AdminDashboardPage from "@/pages/AdminDashboard";
import RegistrationDeskPage from "@/pages/RegistrationDesk";
import EmceePage from "@/pages/Emcee";
import JudgePage from "@/pages/Judge";
import SettingsPage from "@/pages/Settings";

import { EventWorkspace } from "@/features/events/workspace/EventWorkspace";
import EventOverviewPage from "@/features/events/workspace/OverviewPage";
import EventRegistrationPage from "@/features/events/workspace/RegistrationPage";
import EventStagePage from "@/features/events/workspace/StagePage";
import EventJudgesPage from "@/features/events/workspace/JudgesPage";
import EventResultsPage from "@/features/events/workspace/ResultsPage";
import EventSettingsPage from "@/features/events/workspace/SettingsPage";

function EventWorkspaceLayout() {
  return (
    <EventProvider>
      <EventWorkspace />
    </EventProvider>
  );
}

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
                  <Route path="/events/:eventId" element={<EventWorkspaceLayout />}>
                    <Route index element={<Navigate to="overview" replace />} />
                    <Route path="overview" element={<EventOverviewPage />} />
                    <Route path="registration" element={<EventRegistrationPage />} />
                    <Route path="stage" element={<EventStagePage />} />
                    <Route path="judges" element={<EventJudgesPage />} />
                    <Route path="results" element={<EventResultsPage />} />
                    <Route path="settings" element={<EventSettingsPage />} />
                  </Route>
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
                {/* Global app settings — available to every signed-in role */}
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
