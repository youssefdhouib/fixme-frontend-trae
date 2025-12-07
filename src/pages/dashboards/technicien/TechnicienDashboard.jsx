import DashboardLayout from "../../../components/layout/DashboardLayout";
import { Typography } from "@mui/material";

export default function TechnicienDashboard() {
  const menuItems = [{ label: "Dashboard Technicien", path: "/dashboard-technicien" }];

  return (
    <DashboardLayout title="Espace Technicien" menuItems={menuItems}>
      <Typography variant="h5">Espace Technicien</Typography>
      <Typography variant="body2" color="text.secondary">
        Ici, vos collègues pourront ajouter : interventions, planning, disponibilité, etc.
      </Typography>
    </DashboardLayout>
  );
}
