"use client"

import { CircularProgress, Box, Typography, Grid, Paper, Stack, Chip } from "@mui/material"
import { mesDemandesApi } from "../../../api/demande"
import { useEffect, useState } from "react"
import DemandeCard from "../../../components/citoyen/DemandeCard"
import useAuthStore from "../../../store/authStore"
import AssignmentIcon from "@mui/icons-material/Assignment"

export default function MesDemandes() {
  const [demandes, setDemandes] = useState([])
  const [loading, setLoading] = useState(true)

  const citoyenId = useAuthStore((state) => state.id)

  useEffect(() => {
    let isMounted = true

    async function loadDemandes() {
      console.log("Loading requests for citizen ID:", citoyenId)

      if (!citoyenId) {
        console.warn("No citizen ID found")
        if (isMounted) {
          setDemandes([])
          setLoading(false)
        }
        return
      }

      try {
        setLoading(true)
        const res = await mesDemandesApi()
        if (isMounted) {
          console.log("Requests loaded:", res.data)
          setDemandes(res.data)
        }
      } catch (err) {
        console.error("Error loading requests:", err)
        if (isMounted) setDemandes([])
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    Promise.resolve().then(loadDemandes)

    return () => {
      isMounted = false
    }
  }, [citoyenId])

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress sx={{ color: "primary.main", mb: 2 }} />
          <Typography variant="body2" color="text.secondary">
            Chargement de vos demandes...
          </Typography>
        </Box>
      </Box>
    )
  }

  // Calculate demand stats
  const stats = {
    total: demandes.length,
    pending: demandes.filter((d) => d.statut === "EN_ATTENTE").length,
    validated: demandes.filter((d) => d.statut === "VALIDEE").length,
    rejected: demandes.filter((d) => d.statut === "REJETEE").length,
  }

  return (
    <Box sx={{ width: "100%", pb: 4 }}>
      {/* Enhanced Header */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "12px",
              background: "linear-gradient(135deg, #0a3d62 0%, #1b5e7e 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              boxShadow: "0 8px 24px rgba(10, 61, 98, 0.2)",
            }}
          >
            <AssignmentIcon sx={{ fontSize: 24 }} />
          </Box>
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: "primary.main",
                letterSpacing: "-0.5px",
              }}
            >
              Mes demandes
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {stats.total} demande{stats.total !== 1 ? "s" : ""} au total
            </Typography>
          </Box>
        </Stack>

        {/* Stats chips */}
        {stats.total > 0 && (
          <Stack direction="row" spacing={1.5} sx={{ flexWrap: "wrap" }}>
            <Chip
              label={`${stats.pending} en attente`}
              variant="outlined"
              size="small"
              sx={{
                height: 32,
                borderRadius: "8px",
                fontWeight: 600,
                borderColor: "warning.main",
                color: "warning.main",
              }}
            />
            <Chip
              label={`${stats.validated} validées`}
              variant="outlined"
              size="small"
              sx={{
                height: 32,
                borderRadius: "8px",
                fontWeight: 600,
                borderColor: "success.main",
                color: "success.main",
              }}
            />
            <Chip
              label={`${stats.rejected} rejetées`}
              variant="outlined"
              size="small"
              sx={{
                height: 32,
                borderRadius: "8px",
                fontWeight: 600,
                borderColor: "error.main",
                color: "error.main",
              }}
            />
          </Stack>
        )}
      </Box>

      {!demandes || demandes.length === 0 ? (
        <Paper
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: "16px",
            background: "linear-gradient(135deg, rgba(10, 61, 98, 0.06) 0%, rgba(27, 94, 126, 0.03) 100%)",
            border: "2px solid rgba(10, 61, 98, 0.1)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(10, 61, 98, 0.1) 0%, rgba(27, 94, 126, 0.05) 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2.5,
            }}
          >
            <AssignmentIcon sx={{ fontSize: 48, color: "text.secondary", opacity: 0.4 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}>
            Aucune demande pour le moment
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Commencez par soumettre une demande pour qu'elle apparaisse ici.
          </Typography>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {demandes.map((d) => (
            <Grid item xs={12} sm={12} md={6} lg={4} key={d.id}>
              <DemandeCard demande={d} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  )
}
