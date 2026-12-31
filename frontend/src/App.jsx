import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./context/AuthProvider";
import { GuestRoute, ProtectedRoute } from "./components/RouteGuards";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Registration from "./pages/Registration";
import DashboardPage from "./pages/DashboardPage";
import CandidateDashboardPage from "./pages/candidate/CandidateDashboardPage";

import { ROLES } from "./utils/roles";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Guest Routes */}
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/registration" element={<Registration />} />
          </Route>

          {/* Candidate Dashboard */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.CANDIDATE]} />}>
            <Route path="/candidate/dashboard" element={<CandidateDashboardPage />} />
          </Route>

          {/* Recruiter Dashboard */}
          <Route element={<ProtectedRoute allowedRoles={[ROLES.RECRUITER]} />}>
            <Route
              path="/recruiter/dashboard"
              element={<DashboardPage title="Recruiter Dashboard" />}
            />
          </Route>

          {/* Default and unknown routes open Registration first */}
          <Route path="/" element={<Navigate to="/registration" replace />} />
          <Route path="*" element={<Navigate to="/registration" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;