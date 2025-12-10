import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../../../components/layout/DashboardLayout";
import AuthorizedUserForm from "../../../components/admin/AuthorizedUserForm";
import UserRoleTable from "../../../components/admin/UserRoleTable";
import CitoyensList from "../../../components/admin/CitoyensList";

export default function AdminDashboard() {
  return (
    <DashboardLayout
      title=" Espace Administrateur"
    menuItems={[
    { label: "Ajouter Utilisateur autorisé", path: "/dashboard-admin" },
    { label: "Liste utilisateurs autorisés", path: "/dashboard-admin/list" },
    { label: "Gestion citoyens", path: "/dashboard-admin/citoyens" }
  ]}
  
    >
      <Routes>
        <Route index element={<AuthorizedUserForm />} />
        <Route path="list" element={<UserRoleTable />} />
        <Route path="citoyens" element={<CitoyensList />} />
      </Routes>
    </DashboardLayout>
  );
}
