import { Outlet } from "react-router-dom";
import DashboardLayout from "../../../components/layout/DashboardLayout";

export default function CitoyenDashboard() {
  const menuItems = [
    { label: "Dashboard", path: "/dashboard-citoyen" },
    { label: "Mes Demandes", path: "/dashboard-citoyen/mes-demandes" },
    { label: "Soumettre une Demande", path: "/dashboard-citoyen/soumettre-demande" },
    { label: "Mon Profil", path: "/dashboard-citoyen/mon-profil" },
    { label: "Notifications", path: "/dashboard-citoyen/notifications" },
  ];

  return (
    <DashboardLayout title="Espace Citoyen" menuItems={menuItems}>
      <Outlet />
    </DashboardLayout>
  );
}
