"use client"

import { CircularProgress, Box, Typography, Grid, Card, Stack, Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions, Paper, Divider } from "@mui/material"
import { getReclamationsByTechnicienApi } from "../../../api/techniciens"
import { useEffect, useState } from "react"
import useAuthStore from "../../../store/authStore"
import ReportProblemIcon from "@mui/icons-material/ReportProblem"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import PendingIcon from "@mui/icons-material/Pending"
import CancelIcon from "@mui/icons-material/Cancel"
import VisibilityIcon from "@mui/icons-material/Visibility"
import AccessTimeIcon from "@mui/icons-material/AccessTime"

export default function MesReclamations() {
  const [reclamations, setReclamations] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedReclamation, setSelectedReclamation] = useState(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [filterStatut, setFilterStatut] = useState("ALL")

  const technicienId = useAuthStore((state) => state.id)

  useEffect(() => {
    let isMounted = true

    async function loadReclamations() {
      if (!technicienId) {
        if (isMounted) {
          setReclamations([])
          setLoading(false)
        }
        return
      }

      try {
        setLoading(true)
        const res = await getReclamationsByTechnicienApi(technicienId)
        if (isMounted) {
          setReclamations(res.data || [])
        }
      } catch (err) {
        console.error("Error loading reclamations:", err)
        if (isMounted) setReclamations([])
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadReclamations()

    return () => {
      isMounted = false
    }
  }, [technicienId])

  const handleViewDetails = (reclamation) => {
    setSelectedReclamation(reclamation)
    setDetailOpen(true)
  }

  // Filter reclamations
  const filteredReclamations =
    filterStatut === "ALL"
      ? reclamations
      : reclamations.filter((r) => r.statut === filterStatut)

  // Calculate stats
  const stats = {
    total: reclamations.length,
    enAttente: reclamations.filter((r) => r.statut === "EN_ATTENTE").length,
    validees: reclamations.filter((r) => r.statut === "VALIDEE").length,
    rejetees: reclamations.filter((r) => r.statut === "REJETEE").length,
  }

  // Status configuration
  const statusConfig = {
    EN_ATTENTE: {
      label: "En Attente",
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
  }

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress sx={{ color: "primary.main", mb: 2 }} />
          <Typography variant="body2" color="text.secondary">
            Chargement de vos réclamations...
          </Typography>
        </Box>
      </Box>
    )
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
            <ReportProblemIcon sx={{ fontSize: 24 }} />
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
              Mes Réclamations
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {stats.total} réclamation{stats.total !== 1 ? "s" : ""} au total
            </Typography>
          </Box>
        </Stack>

        {/* Stats chips + Filter */}
        {stats.total > 0 && (
          <Stack direction="row" spacing={1.5} sx={{ flexWrap: "wrap", alignItems: "center" }}>
            <Chip
              label="Toutes"
              onClick={() => setFilterStatut("ALL")}
              color={filterStatut === "ALL" ? "primary" : "default"}
              variant={filterStatut === "ALL" ? "filled" : "outlined"}
              size="small"
              sx={{
                height: 32,
                borderRadius: "8px",
                fontWeight: 600,
              }}
            />
            <Chip
              label={`${stats.enAttente} en attente`}
              onClick={() => setFilterStatut("EN_ATTENTE")}
              color={filterStatut === "EN_ATTENTE" ? "warning" : "default"}
              variant={filterStatut === "EN_ATTENTE" ? "filled" : "outlined"}
              size="small"
              sx={{
                height: 32,
                borderRadius: "8px",
                fontWeight: 600,
              }}
            />
            <Chip
              label={`${stats.validees} validées`}
              onClick={() => setFilterStatut("VALIDEE")}
              color={filterStatut === "VALIDEE" ? "success" : "default"}
              variant={filterStatut === "VALIDEE" ? "filled" : "outlined"}
              size="small"
              sx={{
                height: 32,
                borderRadius: "8px",
                fontWeight: 600,
              }}
            />
            <Chip
              label={`${stats.rejetees} rejetées`}
              onClick={() => setFilterStatut("REJETEE")}
              color={filterStatut === "REJETEE" ? "error" : "default"}
              variant={filterStatut === "REJETEE" ? "filled" : "outlined"}
              size="small"
              sx={{
                height: 32,
                borderRadius: "8px",
                fontWeight: 600,
              }}
            />
          </Stack>
        )}
      </Box>

      {!reclamations || reclamations.length === 0 ? (
        <Card
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: "16px",
            background: "linear-gradient(135deg, rgba(10, 61, 98, 0.06) 0%, rgba(27, 94, 126, 0.03) 100%)",
            border: "2px solid rgba(10, 61, 98, 0.1)",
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
            <ReportProblemIcon sx={{ fontSize: 48, color: "text.secondary", opacity: 0.4 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}>
            Aucune réclamation pour le moment
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Vos réclamations apparaîtront ici.
          </Typography>
        </Card>
      ) : filteredReclamations.length === 0 ? (
        <Card
          sx={{
            p: 4,
            textAlign: "center",
            borderRadius: "16px",
          }}
        >
          <Typography variant="h6" color="text.secondary">
            Aucune réclamation avec ce filtre
          </Typography>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {filteredReclamations.map((reclamation) => {
            const status = statusConfig[reclamation.statut] || statusConfig.EN_ATTENTE

            return (
              <Grid item xs={12} sm={12} md={6} lg={4} key={reclamation.id}>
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
                  <Box sx={{ p: 2.5, flex: 1, display: "flex", flexDirection: "column" }}>
                    {/* Titre + Badge */}
                    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1.5, mb: 1.5, alignItems: "flex-start" }}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ flex: 1, color: "primary.main", lineHeight: 1.3 }}
                      >
                        {reclamation.titre}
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
                        mb: 2,
                        lineHeight: 1.55,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {reclamation.description}
                    </Typography>

                    {/* Validation/Rejection Message in Card */}
                    {reclamation.statut === "VALIDEE" && reclamation.reponseAgent && (
                      <Paper
                        elevation={0}
                        sx={{
                          p: 1.5,
                          mb: 1.5,
                          backgroundColor: "rgba(39, 174, 96, 0.08)",
                          border: "1px solid rgba(39, 174, 96, 0.2)",
                          borderRadius: 1.5,
                        }}
                      >
                        <Stack direction="row" spacing={1} alignItems="flex-start">
                          <CheckCircleIcon sx={{ fontSize: 18, color: "success.main", mt: 0.2 }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: "success.main", display: "block", mb: 0.5 }}>
                              Réponse Agent
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color: "text.secondary",
                                fontSize: "0.75rem",
                                lineHeight: 1.4,
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                            >
                              {reclamation.reponseAgent}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    )}

                    {reclamation.statut === "REJETEE" && reclamation.motifRejet && (
                      <Paper
                        elevation={0}
                        sx={{
                          p: 1.5,
                          mb: 1.5,
                          backgroundColor: "rgba(231, 76, 60, 0.08)",
                          border: "1px solid rgba(231, 76, 60, 0.2)",
                          borderRadius: 1.5,
                        }}
                      >
                        <Stack direction="row" spacing={1} alignItems="flex-start">
                          <CancelIcon sx={{ fontSize: 18, color: "error.main", mt: 0.2 }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: "error.main", display: "block", mb: 0.5 }}>
                              Motif du Rejet
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color: "text.secondary",
                                fontSize: "0.75rem",
                                lineHeight: 1.4,
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                            >
                              {reclamation.motifRejet}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    )}

                    {/* Info */}
                    <Stack spacing={1} sx={{ mb: 2, flex: 1 }}>
                      {reclamation.dateSoumission && (
                        <Stack direction="row" alignItems="center" spacing={0.75}>
                          <AccessTimeIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                          <Typography variant="body2" color="text.secondary">
                            {new Date(reclamation.dateSoumission).toLocaleDateString("fr-FR")}
                          </Typography>
                        </Stack>
                      )}

                      {reclamation.prioriteSuggestion && (
                        <Chip
                          label={`Priorité: ${reclamation.prioriteSuggestion}`}
                          size="small"
                          variant="outlined"
                          sx={{ width: "fit-content" }}
                        />
                      )}
                    </Stack>

                    {/* Action Button */}
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<VisibilityIcon />}
                      onClick={() => handleViewDetails(reclamation)}
                      sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: 600,
                      }}
                    >
                      Consulter
                    </Button>
                  </Box>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      )}

      {/* Detail Dialog - Enhanced */}
      <Dialog
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            fontSize: "1.75rem",
            background: "linear-gradient(135deg, rgba(10,61,98,0.05), rgba(27,94,126,0.03))",
            borderBottom: "1px solid #e0e0e0",
            pb: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
              {selectedReclamation?.titre}
            </Typography>
            {selectedReclamation && (
              <Chip
                icon={statusConfig[selectedReclamation.statut]?.icon}
                label={statusConfig[selectedReclamation.statut]?.label || selectedReclamation.statut}
                color={statusConfig[selectedReclamation.statut]?.color}
                size="small"
                sx={{ mt: 0.5 }}
              />
            )}
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {selectedReclamation && (
            <Stack spacing={3}>
              {/* Description */}
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
                  Description
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {selectedReclamation.description}
                </Typography>
              </Box>

              <Divider />

              {/* Date & Priorité */}
              <Grid container spacing={2}>
                {selectedReclamation.dateSoumission && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
                      Date de soumission
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {new Date(selectedReclamation.dateSoumission).toLocaleString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Typography>
                  </Grid>
                )}

                {selectedReclamation.prioriteSuggestion && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
                      Priorité suggérée
                    </Typography>
                    <Chip label={selectedReclamation.prioriteSuggestion} size="small" color="warning" />
                  </Grid>
                )}
              </Grid>

              {/* Photo */}
              {selectedReclamation.photoUrl && (
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
                    Photo jointe
                  </Typography>
                  <Box
                    component="img"
                    src={`${selectedReclamation.photoUrl}`}
                    alt="Réclamation"
                    sx={{
                      maxWidth: "100%",
                      maxHeight: 400,
                      borderRadius: 2,
                      border: "1px solid #e0e0e0",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    }}
                  />
                </Box>
              )}

              {/* Réponse Agent - Enhanced */}
              {selectedReclamation.statut === "VALIDEE" && selectedReclamation.reponseAgent && (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    backgroundColor: "rgba(39, 174, 96, 0.08)",
                    border: "2px solid rgba(39, 174, 96, 0.25)",
                    borderRadius: 2,
                    background: "linear-gradient(135deg, rgba(39, 174, 96, 0.1), rgba(39, 174, 96, 0.05))",
                  }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="flex-start">
                    <CheckCircleIcon sx={{ fontSize: 28, color: "success.main", mt: 0.5 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: "success.main" }}>
                        Réponse de l'agent
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                        {selectedReclamation.reponseAgent}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              )}

              {/* Motif Rejet - Enhanced */}
              {selectedReclamation.statut === "REJETEE" && selectedReclamation.motifRejet && (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    backgroundColor: "rgba(231, 76, 60, 0.08)",
                    border: "2px solid rgba(231, 76, 60, 0.25)",
                    borderRadius: 2,
                    background: "linear-gradient(135deg, rgba(231, 76, 60, 0.1), rgba(231, 76, 60, 0.05))",
                  }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="flex-start">
                    <CancelIcon sx={{ fontSize: 28, color: "error.main", mt: 0.5 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, color: "error.main" }}>
                        Motif du rejet
                      </Typography>
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                        {selectedReclamation.motifRejet}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              )}
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2.5, borderTop: "1px solid #e0e0e0" }}>
          <Button
            onClick={() => setDetailOpen(false)}
            variant="contained"
            sx={{
              background: "linear-gradient(135deg, #0a3d62, #1b5e7e)",
              px: 3,
              borderRadius: 2,
            }}
          >
            Fermer
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

