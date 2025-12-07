
import { useEffect, useState } from "react";
import { Typography, Grid, Card, Box } from "@mui/material";
import { mesDemandesApi } from "../../../api/demande";
import AssignmentIcon from '@mui/icons-material/Assignment';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const StatCard = ({ title, value, icon, color }) => (
  <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', p: 2 }}>
    <Box sx={{ mr: 2, color: color }}>
      {icon}
    </Box>
    <Box>
      <Typography variant="h4" fontWeight="bold">{value}</Typography>
      <Typography variant="body2" color="text.secondary">{title}</Typography>
    </Box>
  </Card>
);

export default function DashboardHome() {
  const [demandes, setDemandes] = useState([]);

  useEffect(() => {
    const loadDemandes = async () => {
      try {
        const res = await mesDemandesApi();
        setDemandes(res.data || []);
      } catch (err) {
        console.error("Erreur chargement demandes", err);
      }
    };
    loadDemandes();
  }, []);

  const stats = {
    total: demandes.length,
    enAttente: demandes.filter(d => d.etat === "EN_ATTENTE" || !d.etat).length,
    validees: demandes.filter(d => d.etat === "VALIDE").length,
    rejetees: demandes.filter(d => d.etat === "REJETE").length,
  };

  return (
    <>
      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        Bienvenue dans votre espace Citoyen
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Total Demandes" 
            value={stats.total} 
            icon={<AssignmentIcon fontSize="large" />} 
            color="primary.main" 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="En attente" 
            value={stats.enAttente} 
            icon={<PendingActionsIcon fontSize="large" />} 
            color="warning.main" 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Validées" 
            value={stats.validees} 
            icon={<CheckCircleIcon fontSize="large" />} 
            color="success.main" 
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard 
            title="Rejetées" 
            value={stats.rejetees} 
            icon={<CancelIcon fontSize="large" />} 
            color="error.main" 
          />
        </Grid>
      </Grid>
    </>
  );
}
