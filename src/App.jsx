import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { ROLES } from "./utils/roles";

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ResetPassword from "./pages/auth/ResetPassword";
import VerifyOtp from "./pages/auth/VerifyOtp";

import CitoyenDashboard from "./pages/dashboards/citoyen/CitoyenDashboard";
import DashboardHome from "./pages/dashboards/citoyen/DashboardHome";
import MesDemandes from "./pages/dashboards/citoyen/MesDemandes";
import SoumettreDemande from "./pages/dashboards/citoyen/SoumettreDemande";
import MonProfil from "./pages/dashboards/citoyen/MonProfil";
import MesNotifications from "./pages/dashboards/citoyen/MesNotifications";
import TechnicienDashboard from "./pages/dashboards/technicien/TechnicienDashboard";
import DashboardTechHome from "./pages/dashboards/technicien/DashboardTechHome";
import InterventionsTechnicien from "./pages/dashboards/technicien/InterventionsTechnicien";
import SoumettreReclamation from "./pages/dashboards/technicien/SoumettreReclamation";
import MesReclamations from "./pages/dashboards/technicien/MesReclamations";
import NotificationsTechnicien from "./pages/dashboards/technicien/NotificationsTechnicien";
import MonProfilTechnicien from "./pages/dashboards/technicien/MonProfilTechnicien";
import AgentDashboard from "./pages/dashboards/agent/AgentDashboard";
import AdminDashboard from "./pages/dashboards/admin/AdminDashboard";
import AutoRedirect from "./components/common/AutoRedirect";
export default function App() {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />
      
      {/* Redirection après login */}
      <Route path="/redirect" element={<AutoRedirect />} />
      {/* Dashboards */}
      <Route
        path="/dashboard-citoyen/*"
        element={
          <ProtectedRoute roles={[ROLES.CITOYEN]}>
            <CitoyenDashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="mes-demandes" element={<MesDemandes />} />
        <Route path="soumettre-demande" element={<SoumettreDemande />} />
        <Route path="mon-profil" element={<MonProfil />} />
        <Route path="notifications" element={<MesNotifications />} />
      </Route>

      <Route
        path="/dashboard-technicien/*"
        element={
          <ProtectedRoute roles={[ROLES.TECHNICIEN]}>
            <TechnicienDashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardTechHome />} />
        <Route path="interventions" element={<InterventionsTechnicien />} />
        <Route path="soumettre-reclamation" element={<SoumettreReclamation />} />
        <Route path="mes-reclamations" element={<MesReclamations />} />
        <Route path="notifications" element={<NotificationsTechnicien />} />
        <Route path="mon-profil" element={<MonProfilTechnicien />} />
      </Route>

      <Route
        path="/dashboard-agent"
        element={
          <ProtectedRoute roles={[ROLES.AGENT_MUNICIPAL]}>
            <AgentDashboard />
          </ProtectedRoute>
        }
      />

      <Route
    path="/dashboard-admin/*"
    element={
      <ProtectedRoute roles={[ROLES.ADMIN]}>
        <AdminDashboard />
      </ProtectedRoute>
    }
   />


      {/* Default */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
