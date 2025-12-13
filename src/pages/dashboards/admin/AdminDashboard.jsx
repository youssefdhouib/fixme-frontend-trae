import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../../../components/layout/DashboardLayout";

import AuthorizedUserForm from "../../../components/admin/AuthorizedUserForm";
import UserRoleTable from "../../../components/admin/UserRoleTable";
import CitoyensList from "../../../components/admin/CitoyensList";
import ServiceMunicipalList from "../../../components/admin/ServiceMunicipalList";
import TechnicienList from "../../../components/admin/TechnicienList";
import EquipementList from "../../../components/admin/EquipementList";

// ✅ Added imports (these must exist in /src/components/admin/)
import TypeRessourceList from "../../../components/admin/TypeRessourceList";
import StockRessourceList from "../../../components/admin/StockRessourceList";

export default function AdminDashboard() {
  return (
    <DashboardLayout
      title="Espace Administrateur"
      menuItems={[
        { label: "Utilisateurs autorisés", path: "/dashboard-admin" },
        { label: "Liste utilisateurs autorisés", path: "/dashboard-admin/list" },
        { label: "Gestion citoyens", path: "/dashboard-admin/citoyens" },
        { label: "Services municipaux", path: "/dashboard-admin/services" },
        { label: "Techniciens", path: "/dashboard-admin/techniciens" },
        { label: "Équipements", path: "/dashboard-admin/equipements" },

        // ✅ Added menu items
        { label: "Types ressources", path: "/dashboard-admin/types-ressources" },
        { label: "Stocks", path: "/dashboard-admin/stocks" },
      ]}
    >
      <Routes>
        <Route index element={<AuthorizedUserForm />} />
        <Route path="list" element={<UserRoleTable />} />
        <Route path="citoyens" element={<CitoyensList />} />
        <Route path="services" element={<ServiceMunicipalList />} />
        <Route path="techniciens" element={<TechnicienList />} />
        <Route path="equipements" element={<EquipementList />} />

        {/* ✅ Added routes */}
        <Route path="types-ressources" element={<TypeRessourceList />} />
        <Route path="stocks" element={<StockRessourceList />} />
      </Routes>
    </DashboardLayout>
  );
}
