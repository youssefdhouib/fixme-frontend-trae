import { Outlet } from "react-router-dom";
import DashboardLayout from "../../../components/layout/DashboardLayout";

export default function TechnicienDashboard() {
  const menuItems = [
    { label: "Dashboard", path: "/dashboard-technicien" },
    { label: "Interventions", path: "/dashboard-technicien/interventions" },
    { label: "Soumettre une Réclamation", path: "/dashboard-technicien/soumettre-reclamation" },
    { label: "Mes Réclamations", path: "/dashboard-technicien/mes-reclamations" },
    { label: "Notifications", path: "/dashboard-technicien/notifications" },
    { label: "Mon Profil", path: "/dashboard-technicien/mon-profil" },
  ];

  return (
    <DashboardLayout title="Espace Technicien" menuItems={menuItems}>
      <Outlet />
    </DashboardLayout>
  );
}
