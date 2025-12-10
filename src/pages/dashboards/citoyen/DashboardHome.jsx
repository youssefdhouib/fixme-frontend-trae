"use client"

import { useEffect, useState } from "react"
import { Typography, Grid, Card, Box, CardContent } from "@mui/material"
import { mesDemandesApi } from "../../../api/demande"
import { getCitoyenByIdApi } from "../../../api/citoyen"
import AssignmentIcon from "@mui/icons-material/Assignment"
import PendingActionsIcon from "@mui/icons-material/PendingActions"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import CancelIcon from "@mui/icons-material/Cancel"
import useAuthStore from "../../../store/authStore"

const StatCard = ({ title, value, icon, bgColor }) => (
  <Card
    sx={{
      height: "100%",
      background: `linear-gradient(135deg, ${bgColor} 0%, ${bgColor}dd 100%)`,
      border: "none",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
      borderRadius: 2.5,
      transition: "all 0.3s ease",
      "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.12)",
      },
    }}
  >
    <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <Box
        sx={{
          p: 1.5,
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          borderRadius: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
        }}
      >
        {icon}
      </Box>

      <Box>
        <Typography variant="h5" sx={{ fontWeight: 700, color: "white" }}>
          {value}
        </Typography>
        <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)" }}>
          {title}
        </Typography>
      </Box>
    </CardContent>
  </Card>
)

export default function DashboardHome() {
  const [demandes, setDemandes] = useState([])
  const [loading, setLoading] = useState(true)

  const { id } = useAuthStore();
  const [prenom, setPrenom] = useState("");
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await getCitoyenByIdApi(id);
        setPrenom(res.data.prenom);
        console.log("Prenom chargé :", res.data.prenom);
      } catch (e) {
        console.error("Erreur chargement prenom :", e);
      }
    };

    if (id) loadProfile();
  }, [id]);
  useEffect(() => {
    const loadDemandes = async () => {
      try {
        const res = await mesDemandesApi()
        setDemandes(res.data || [])
      } catch (e) {
        console.error("Erreur chargement demandes :", e)
      } finally {
        setLoading(false)
      }
    }
    loadDemandes()
  }, [])

  // ✅ Use statut everywhere (NEVER etat)
  const stats = {
    total: demandes.length,
    enAttente: demandes.filter((d) => d.statut === "EN_ATTENTE" || !d.statut).length,
    validees: demandes.filter((d) => d.statut === "VALIDEE").length,
    rejetees: demandes.filter((d) => d.statut === "REJETEE").length,
  }

  // ✅ Colors for badge depending on statut
  const statusStyle = {
    VALIDEE: { bg: "rgba(39, 174, 96, 0.1)", color: "#27AE60" },
    REJETEE: { bg: "rgba(231, 76, 60, 0.1)", color: "#E74C3C" },
    EN_ATTENTE: { bg: "rgba(243, 156, 18, 0.1)", color: "#F39C12" },
  }

  return (
    <Box>
      {/* HEADER */}
      <Typography variant="h3" sx={{ fontWeight: 700, color: "primary.main", mb: 1 }}>
        Bonjour, {prenom || "Utilisateur"} !
      </Typography>


      <Typography sx={{ color: "text.secondary", mb: 4 }}>
        Bienvenue dans votre espace FixMe.
      </Typography>

      {/* STATS */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Total Demandes" value={stats.total} icon={<AssignmentIcon />} bgColor="#0A3D62" />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="En attente" value={stats.enAttente} icon={<PendingActionsIcon />} bgColor="#F39C12" />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Validées" value={stats.validees} icon={<CheckCircleIcon />} bgColor="#27AE60" />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Rejetées" value={stats.rejetees} icon={<CancelIcon />} bgColor="#E74C3C" />
        </Grid>
      </Grid>

      {/* ACTIVITÉ RÉCENTE */}
      <Card sx={{ p: 3, borderRadius: 2, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          Activité récente
        </Typography>

        {loading ? (
          <Typography>Chargement...</Typography>
        ) : demandes.length === 0 ? (
          <Typography>Aucune demande pour le moment.</Typography>
        ) : (
          demandes.slice(0, 5).map((d, i) => {
            const style = statusStyle[d.statut] || statusStyle.EN_ATTENTE

            return (
              <Box key={i} sx={{ mb: 2, pb: 2, borderBottom: "1px solid #eee" }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                  <Typography sx={{ fontWeight: 600, color: "primary.main" }}>
                    {d.titre}
                  </Typography>

                  {/* BADGE */}
                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      backgroundColor: style.bg,
                      color: style.color,
                    }}
                  >
                    {d.statut}
                  </Box>
                </Box>

                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {d.description}
                </Typography>
              </Box>
            )
          })
        )}
      </Card>
    </Box>
  )
}
