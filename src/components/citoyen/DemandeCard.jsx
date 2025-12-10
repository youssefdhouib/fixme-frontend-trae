import { Card, CardContent, Typography, Chip, Box, Stack, Divider, Paper } from "@mui/material"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import CancelIcon from "@mui/icons-material/Cancel"
import PendingIcon from "@mui/icons-material/PendingActions"
import RoomIcon from "@mui/icons-material/Room"
import ReportProblemIcon from "@mui/icons-material/ReportProblem"

export default function DemandeCard({ demande }) {
  if (!demande) return null

  // Couleurs + icônes selon statut
  const statusConfig = {
    EN_ATTENTE: {
      label: "En attente",
      color: "warning",
      icon: <PendingIcon fontSize="small" />,
    },
    VALIDEE: {
      label: "Validée",
      color: "success",
      icon: <CheckCircleIcon fontSize="small" />,
    },
    REJETEE: {
      label: "Rejetée",
      color: "error",
      icon: <CancelIcon fontSize="small" />,
    },
    EN_COURS: {
      label: "En cours",
      color: "info",
      icon: <AccessTimeIcon fontSize="small" />,
    },
    TERMINEE: {
      label: "Terminée",
      color: "success",
      icon: <CheckCircleIcon fontSize="small" />,
    },
  }

  const status = statusConfig[demande.statut] || statusConfig.EN_ATTENTE

  return (
    <Card
      sx={{
        borderRadius: "14px",
        transition: "all 0.3s ease",
        border: "1px solid rgba(0,0,0,0.06)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        "&:hover": {
          boxShadow: "0px 12px 36px rgba(0,0,0,0.12)",
          transform: "translateY(-4px)",
          borderColor: "rgba(10, 61, 98, .2)",
        },
      }}
    >
      <CardContent sx={{ pb: 2, flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Titre + Badge */}
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1.5, mb: 1.5 }}>
          <Typography variant="h6" fontWeight={700} sx={{ flex: 1, color: "primary.main", lineHeight: 1.3 }}>
            {demande.titre}
          </Typography>

          <Chip
            icon={status.icon}
            label={status.label}
            color={status.color}
            size="small"
            sx={{
              fontWeight: 600,
              height: 28,
              fontSize: "0.75rem",
              borderRadius: "8px",
            }}
          />
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 1.5,
            lineHeight: 1.55,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {demande.description}
        </Typography>

        <Divider sx={{ my: 1.5 }} />

        {/* Localisation */}
        {demande.localisation && (
          <Stack direction="row" alignItems="center" spacing={0.75} sx={{ mb: 1 }}>
            <RoomIcon sx={{ fontSize: 16, color: "text.secondary" }} />
            <Typography variant="body2" color="text.secondary">
              {demande.localisation}
            </Typography>
          </Stack>
        )}

        {/* 🔥 MOTIF DE REJET (Affichage Premium) */}
        {demande.statut === "REJETEE" && demande.motifRejet && (
          <Paper
            elevation={0}
            sx={{
              mt: 2,
              p: 2,
              borderRadius: 2,
              backgroundColor: "rgba(255, 0, 0, 0.05)",
              border: "1px solid rgba(255, 0, 0, 0.2)",
              animation: "fadeIn 0.3s ease",
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="flex-start">
              <ReportProblemIcon sx={{ color: "#E53935", fontSize: 22 }} />

              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#E53935", mb: 0.5 }}>
                  Motif du rejet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                  {demande.motifRejet}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        )}
      </CardContent>
    </Card>
  )
}
