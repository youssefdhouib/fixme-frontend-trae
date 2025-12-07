import { Card, CardContent, Typography, Chip, Box } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PendingIcon from "@mui/icons-material/PendingActions";
import RoomIcon from "@mui/icons-material/Room";

export default function DemandeCard({ demande }) {
  if (!demande) return null;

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
      color: "primary",
      icon: <CheckCircleIcon fontSize="small" />,
    },
  };

  const status = statusConfig[demande.statut] || statusConfig.EN_ATTENTE;

  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        p: 1,
        transition: "0.2s",
        "&:hover": { boxShadow: 6, transform: "scale(1.01)" },
      }}
    >
      <CardContent>

        {/* Ligne titre + badge */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontWeight="bold">
            {demande.titre}
          </Typography>

          <Chip
            icon={status.icon}
            label={status.label}
            color={status.color}
            variant="filled"
            sx={{ fontWeight: "bold" }}
          />
        </Box>

        {/* Description */}
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {demande.description}
        </Typography>

        {/* Localisation */}
        {demande.localisation && (
          <Box display="flex" alignItems="center" sx={{ mt: 1 }} color="grey.600">
            <RoomIcon fontSize="small" sx={{ mr: 0.5 }} />
            <Typography variant="body2">{demande.localisation}</Typography>
          </Box>
        )}

        {/* Footer avec ID */}
        <Typography
          variant="caption"
          sx={{ mt: 1, display: "block", color: "grey.500" }}
        >
          Demande #{demande.id}
        </Typography>
      </CardContent>
    </Card>
  );
}
