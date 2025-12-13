"use client"

import { useEffect, useState } from "react"
import { Typography, Grid, Card, Box, CardContent, CircularProgress, Paper, Stack } from "@mui/material"
import { getInterventionsByTechnicienApi } from "../../../api/techniciens"
import { getTechnicienByIdApi } from "../../../api/techniciens"
import { getReclamationsByTechnicienApi } from "../../../api/techniciens"
import { getNotificationsByTechnicienApi } from "../../../api/techniciens"
import AssignmentIcon from "@mui/icons-material/Assignment"
import BuildIcon from "@mui/icons-material/Build"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import ReportProblemIcon from "@mui/icons-material/ReportProblem"
import NotificationsIcon from "@mui/icons-material/Notifications"
import useAuthStore from "../../../store/authStore"
import { useNavigate } from "react-router-dom"
import { Button, Chip } from "@mui/material"
import VisibilityIcon from "@mui/icons-material/Visibility"

const StatCard = ({ title, value, icon, bgColor, onClick }) => (
  <Card
    onClick={onClick}
    sx={{
      height: "100%",
      background: `linear-gradient(135deg, ${bgColor} 0%, ${bgColor}dd 100%)`,
      border: "none",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
      borderRadius: 2.5,
      transition: "all 0.3s ease",
      cursor: onClick ? "pointer" : "default",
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

export default function DashboardTechHome() {
  const [interventions, setInterventions] = useState([])
  const [reclamations, setReclamations] = useState([])
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const { id } = useAuthStore()
  const [prenom, setPrenom] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const loadData = async () => {
      if (!id) {
        setLoading(false)
        return
      }

      try {
        // Load technicien profile
        const techRes = await getTechnicienByIdApi(id)
        setPrenom(techRes.data.prenom || "")

        // Load interventions
        const interventionsRes = await getInterventionsByTechnicienApi(id)
        setInterventions(interventionsRes.data || [])

        // Load reclamations
        const reclamationsRes = await getReclamationsByTechnicienApi(id)
        setReclamations(reclamationsRes.data || [])

        // Load notifications
        const notificationsRes = await getNotificationsByTechnicienApi(id)
        setNotifications(notificationsRes.data || [])
      } catch (e) {
        console.error("Erreur chargement données:", e)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [id])

  // Calculate stats - matching backend enum StatutIntervention
  const stats = {
    totalInterventions: interventions.length,
    planifiees: interventions.filter((i) => i.statut === "PLANIFIE").length,
    enCours: interventions.filter((i) => i.statut === "EN_COURS").length,
    reportees: interventions.filter((i) => i.statut === "REPORTE").length,
    annulees: interventions.filter((i) => i.statut === "ANNULE").length,
    termineesTech: interventions.filter((i) => i.statut === "TermineTech").length,
    terminees: interventions.filter((i) => i.statut === "TERMINE").length,
    totalTerminees: interventions.filter((i) => i.statut === "TERMINE" || i.statut === "TermineTech").length,
    totalReclamations: reclamations.length,
    notificationsNonLues: notifications.filter((n) => !n.lu).length,
  }

  // Status style for interventions - matching backend enum StatutIntervention
  const statusStyle = {
    PLANIFIE: { bg: "rgba(33, 150, 243, 0.1)", color: "#2196F3" },
    EN_COURS: { bg: "rgba(255, 152, 0, 0.1)", color: "#FF9800" },
    REPORTE: { bg: "rgba(158, 158, 158, 0.1)", color: "#9E9E9E" },
    ANNULE: { bg: "rgba(231, 76, 60, 0.1)", color: "#E74C3C" },
    TermineTech: { bg: "rgba(39, 174, 96, 0.1)", color: "#27AE60" },
    TERMINE: { bg: "rgba(39, 174, 96, 0.1)", color: "#27AE60" },
  }

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
        <CircularProgress sx={{ color: "primary.main" }} />
      </Box>
    )
  }

  return (
    <Box>
      {/* HEADER - Enhanced */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 800,
            color: "primary.main",
            mb: 1,
            background: "linear-gradient(135deg, #0a3d62, #0ABDE3)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Bonjour, {prenom || "Technicien"} !
        </Typography>
        <Typography variant="body1" sx={{ color: "text.secondary", fontSize: "1.1rem" }}>
          Bienvenue dans votre espace technicien FixMe. Gérez vos interventions et réclamations.
        </Typography>
      </Box>

      {/* STATS */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Interventions Affectées"
            value={stats.totalInterventions}
            icon={<AssignmentIcon />}
            bgColor="#0A3D62"
            onClick={() => navigate("/dashboard-technicien/interventions")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="En Cours"
            value={stats.enCours}
            icon={<BuildIcon />}
            bgColor="#F39C12"
            onClick={() => navigate("/dashboard-technicien/interventions")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Terminées"
            value={stats.totalTerminees}
            icon={<CheckCircleIcon />}
            bgColor="#27AE60"
            onClick={() => navigate("/dashboard-technicien/interventions")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Réclamations"
            value={stats.totalReclamations}
            icon={<ReportProblemIcon />}
            bgColor="#E74C3C"
            onClick={() => navigate("/dashboard-technicien/mes-reclamations")}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Notifications Non Lues"
            value={stats.notificationsNonLues}
            icon={<NotificationsIcon />}
            bgColor="#0ABDE3"
            onClick={() => navigate("/dashboard-technicien/notifications")}
          />
        </Grid>
      </Grid>

      {/* ACTIVITÉ RÉCENTE - INTERVENTIONS - Enhanced */}
      <Card
        sx={{
          p: 3,
          borderRadius: 3,
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          mb: 3,
          border: "1px solid rgba(0,0,0,0.06)",
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            pb: 2,
            borderBottom: "2px solid rgba(10, 61, 98, 0.1)",
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: "primary.main", mb: 0.5 }}>
              Dernières Interventions
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {interventions.length} intervention{interventions.length !== 1 ? "s" : ""} au total
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate("/dashboard-technicien/interventions")}
            startIcon={<VisibilityIcon />}
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            Voir tout
          </Button>
        </Box>

        {interventions.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <BuildIcon sx={{ fontSize: 48, color: "text.secondary", opacity: 0.3, mb: 1 }} />
            <Typography color="text.secondary">Aucune intervention pour le moment.</Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            {interventions.slice(0, 5).map((i, idx) => {
              const style = statusStyle[i.statut] || statusStyle.PLANIFIE

              return (
                <Paper
                  key={idx}
                  elevation={0}
                  sx={{
                    p: 2,
                    border: "1px solid rgba(0,0,0,0.06)",
                    borderRadius: 2,
                    transition: "all 0.2s ease",
                    "&:hover": {
                      backgroundColor: "rgba(10, 61, 98, 0.02)",
                      borderColor: "rgba(10, 61, 98, 0.2)",
                      transform: "translateX(4px)",
                    },
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1, alignItems: "flex-start" }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontWeight: 600, color: "primary.main", mb: 0.5 }}>
                        {i.titre}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          mb: 1,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {i.description}
                      </Typography>
                      {i.dateDebut && (
                        <Typography variant="caption" sx={{ color: "text.secondary" }}>
                          Date début: {new Date(i.dateDebut).toLocaleDateString("fr-FR")}
                        </Typography>
                      )}
                    </Box>

                    <Chip
                      label={i.statut || "PLANIFIE"}
                      size="small"
                      sx={{
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 1.5,
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        backgroundColor: style.bg,
                        color: style.color,
                        border: `1px solid ${style.color}30`,
                      }}
                    />
                  </Box>
                </Paper>
              )
            })}
          </Stack>
        )}
      </Card>

      {/* NOTIFICATIONS RÉCENTES - Enhanced */}
      <Card
        sx={{
          p: 3,
          borderRadius: 3,
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          border: "1px solid rgba(0,0,0,0.06)",
          transition: "all 0.3s ease",
          "&:hover": {
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            pb: 2,
            borderBottom: "2px solid rgba(10, 61, 98, 0.1)",
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: "primary.main", mb: 0.5 }}>
              Dernières Notifications
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {notifications.length} notification{notifications.length !== 1 ? "s" : ""} •{" "}
              {stats.notificationsNonLues} non lue{stats.notificationsNonLues !== 1 ? "s" : ""}
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate("/dashboard-technicien/notifications")}
            startIcon={<VisibilityIcon />}
            sx={{ borderRadius: 2, fontWeight: 600 }}
          >
            Voir tout
          </Button>
        </Box>

        {notifications.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <NotificationsIcon sx={{ fontSize: 48, color: "text.secondary", opacity: 0.3, mb: 1 }} />
            <Typography color="text.secondary">Aucune notification pour le moment.</Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            {notifications.slice(0, 5).map((n, idx) => (
              <Paper
                key={idx}
                elevation={0}
                sx={{
                  p: 2,
                  border: "1px solid rgba(0,0,0,0.06)",
                  borderRadius: 2,
                  backgroundColor: n.lu ? "transparent" : "rgba(10, 61, 98, 0.03)",
                  borderLeft: `3px solid ${n.lu ? "transparent" : "#0ABDE3"}`,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    backgroundColor: n.lu ? "rgba(10, 61, 98, 0.02)" : "rgba(10, 61, 98, 0.05)",
                    transform: "translateX(4px)",
                  },
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1, alignItems: "flex-start" }}>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                      <Typography sx={{ fontWeight: n.lu ? 600 : 700, color: "primary.main" }}>
                        {n.titre}
                      </Typography>
                      {!n.lu && (
                        <Chip
                          label="Nouveau"
                          color="primary"
                          size="small"
                          sx={{ height: 20, fontSize: "0.65rem", fontWeight: 700 }}
                        />
                      )}
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        mb: 1,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {n.message}
                    </Typography>
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      {new Date(n.dateEnvoi).toLocaleString("fr-FR", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            ))}
          </Stack>
        )}
      </Card>
    </Box>
  )
}

