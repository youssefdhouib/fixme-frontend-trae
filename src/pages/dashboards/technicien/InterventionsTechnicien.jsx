"use client"

import { CircularProgress, Box, Typography, Grid, Card, Stack, Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions, Divider, Paper } from "@mui/material"
import { getInterventionsByTechnicienApi, getInterventionByIdApi } from "../../../api/techniciens"
import { useEffect, useState } from "react"
import useAuthStore from "../../../store/authStore"
import BuildIcon from "@mui/icons-material/Build"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import CancelIcon from "@mui/icons-material/Cancel"
import VisibilityIcon from "@mui/icons-material/Visibility"
import RoomIcon from "@mui/icons-material/Room"
import PersonIcon from "@mui/icons-material/Person"
import CalendarTodayIcon from "@mui/icons-material/CalendarToday"

export default function InterventionsTechnicien() {
  const [interventions, setInterventions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedIntervention, setSelectedIntervention] = useState(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [filterStatut, setFilterStatut] = useState("ALL")

  const technicienId = useAuthStore((state) => state.id)
  console.log("technicienId", technicienId)

  useEffect(() => {
    let isMounted = true

    async function loadInterventions() {
      if (!technicienId) {
        if (isMounted) {
          setInterventions([])
          setLoading(false)
        }
        return
      }

      try {
        setLoading(true)
        const res = await getInterventionsByTechnicienApi(technicienId)
        if (isMounted) {
          setInterventions(res.data || [])
        }
      } catch (err) {
        console.error("Error loading interventions:", err)
        if (isMounted) setInterventions([])
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadInterventions()

    return () => {
      isMounted = false
    }
  }, [technicienId])

  const handleViewDetails = async (id) => {
    try {
      const res = await getInterventionByIdApi(id)
      setSelectedIntervention(res.data)
      setDetailOpen(true)
    } catch (err) {
      console.error("Error loading intervention details:", err)
    }
  }

  // Calculate stats
  const stats = {
    total: interventions.length,
    planifiees: interventions.filter((i) => i.statut === "PLANIFIE").length,
    enCours: interventions.filter((i) => i.statut === "EN_COURS").length,
    reportees: interventions.filter((i) => i.statut === "REPORTE").length,
    annulees: interventions.filter((i) => i.statut === "ANNULE").length,
    termineesTech: interventions.filter((i) => i.statut === "TermineTech").length,
    terminees: interventions.filter((i) => i.statut === "TERMINE").length,
  }

  // Filter interventions based on selected status
  const filteredInterventions =
    filterStatut === "ALL"
      ? interventions
      : filterStatut === "TERMINEE" // Combine both terminée statuses
      ? interventions.filter((i) => i.statut === "TERMINE" || i.statut === "TermineTech")
      : interventions.filter((i) => i.statut === filterStatut)

  // Status configuration - matching backend enum StatutIntervention
  const statusConfig = {
    PLANIFIE: {
      label: "Planifiée",
      color: "info",
      icon: <AccessTimeIcon fontSize="small" />,
    },
    EN_COURS: {
      label: "En Cours",
      color: "warning",
      icon: <BuildIcon fontSize="small" />,
    },
    REPORTE: {
      label: "Reportée",
      color: "default",
      icon: <AccessTimeIcon fontSize="small" />,
    },
    ANNULE: {
      label: "Annulée",
      color: "error",
      icon: <CancelIcon fontSize="small" />,
    },
    TermineTech: {
      label: "Terminée (Tech)",
      color: "success",
      icon: <CheckCircleIcon fontSize="small" />,
    },
    TERMINE: {
      label: "Terminée",
      color: "success",
      icon: <CheckCircleIcon fontSize="small" />,
    },
  }

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 400 }}>
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress sx={{ color: "primary.main", mb: 2 }} />
          <Typography variant="body2" color="text.secondary">
            Chargement de vos interventions...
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
            <BuildIcon sx={{ fontSize: 24 }} />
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
              Mes Interventions
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {filterStatut === "ALL" 
                ? `${stats.total} intervention${stats.total !== 1 ? "s" : ""} au total`
                : `${filteredInterventions.length} intervention${filteredInterventions.length !== 1 ? "s" : ""} affichée${filteredInterventions.length !== 1 ? "s" : ""}`
              }
            </Typography>
          </Box>
        </Stack>

        {/* Interactive Filter Chips */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            borderRadius: 2,
            backgroundColor: "rgba(10, 61, 98, 0.02)",
            border: "1px solid rgba(10, 61, 98, 0.08)",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: "text.secondary" }}>
            Filtrer par statut
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ flexWrap: "wrap" }}>
            <Chip
              icon={statusConfig.PLANIFIE.icon}
              label={`Toutes (${stats.total})`}
              onClick={() => setFilterStatut("ALL")}
              variant={filterStatut === "ALL" ? "filled" : "outlined"}
              color={filterStatut === "ALL" ? "primary" : "default"}
              sx={{
                height: 36,
                borderRadius: "10px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                },
              }}
            />
            <Chip
              icon={statusConfig.PLANIFIE.icon}
              label={`Planifiées (${stats.planifiees})`}
              onClick={() => setFilterStatut("PLANIFIE")}
              variant={filterStatut === "PLANIFIE" ? "filled" : "outlined"}
              color={filterStatut === "PLANIFIE" ? "info" : "default"}
              sx={{
                height: 36,
                borderRadius: "10px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                borderColor: filterStatut === "PLANIFIE" ? "info.main" : "info.main",
                color: filterStatut === "PLANIFIE" ? "white" : "info.main",
                backgroundColor: filterStatut === "PLANIFIE" ? "info.main" : "transparent",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 8px rgba(33, 150, 243, 0.2)",
                  backgroundColor: filterStatut === "PLANIFIE" ? "info.main" : "rgba(33, 150, 243, 0.08)",
                },
              }}
            />
            <Chip
              icon={statusConfig.EN_COURS.icon}
              label={`En Cours (${stats.enCours})`}
              onClick={() => setFilterStatut("EN_COURS")}
              variant={filterStatut === "EN_COURS" ? "filled" : "outlined"}
              color={filterStatut === "EN_COURS" ? "warning" : "default"}
              sx={{
                height: 36,
                borderRadius: "10px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                borderColor: "warning.main",
                color: filterStatut === "EN_COURS" ? "white" : "warning.main",
                backgroundColor: filterStatut === "EN_COURS" ? "warning.main" : "transparent",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 8px rgba(255, 152, 0, 0.2)",
                  backgroundColor: filterStatut === "EN_COURS" ? "warning.main" : "rgba(255, 152, 0, 0.08)",
                },
              }}
            />
            <Chip
              icon={statusConfig.REPORTE.icon}
              label={`Reportées (${stats.reportees})`}
              onClick={() => setFilterStatut("REPORTE")}
              variant={filterStatut === "REPORTE" ? "filled" : "outlined"}
              sx={{
                height: 36,
                borderRadius: "10px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                borderColor: "text.secondary",
                color: filterStatut === "REPORTE" ? "white" : "text.secondary",
                backgroundColor: filterStatut === "REPORTE" ? "text.secondary" : "transparent",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  backgroundColor: filterStatut === "REPORTE" ? "text.secondary" : "rgba(0,0,0,0.04)",
                },
              }}
            />
            <Chip
              icon={statusConfig.TERMINE.icon}
              label={`Terminées (${stats.terminees + stats.termineesTech})`}
              onClick={() => setFilterStatut("TERMINEE")}
              variant={filterStatut === "TERMINEE" ? "filled" : "outlined"}
              color={filterStatut === "TERMINEE" ? "success" : "default"}
              sx={{
                height: 36,
                borderRadius: "10px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                borderColor: "success.main",
                color: filterStatut === "TERMINEE" ? "white" : "success.main",
                backgroundColor: filterStatut === "TERMINEE" ? "success.main" : "transparent",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 8px rgba(39, 174, 96, 0.2)",
                  backgroundColor: filterStatut === "TERMINEE" ? "success.main" : "rgba(39, 174, 96, 0.08)",
                },
              }}
            />
            <Chip
              icon={statusConfig.ANNULE.icon}
              label={`Annulées (${stats.annulees})`}
              onClick={() => setFilterStatut("ANNULE")}
              variant={filterStatut === "ANNULE" ? "filled" : "outlined"}
              color={filterStatut === "ANNULE" ? "error" : "default"}
              sx={{
                height: 36,
                borderRadius: "10px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                borderColor: "error.main",
                color: filterStatut === "ANNULE" ? "white" : "error.main",
                backgroundColor: filterStatut === "ANNULE" ? "error.main" : "transparent",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 8px rgba(231, 76, 60, 0.2)",
                  backgroundColor: filterStatut === "ANNULE" ? "error.main" : "rgba(231, 76, 60, 0.08)",
                },
              }}
            />
          </Stack>
          {filterStatut !== "ALL" && (
            <Typography variant="caption" sx={{ mt: 1.5, display: "block", color: "text.secondary" }}>
              Affichage de {filteredInterventions.length} intervention{filteredInterventions.length !== 1 ? "s" : ""} 
              {filterStatut === "TERMINEE" && " (TERMINE + TermineTech)"}
              {filterStatut !== "TERMINEE" && ` (${statusConfig[filterStatut]?.label || filterStatut})`}
            </Typography>
          )}
        </Paper>
      </Box>

      {/* Results Section */}
      {interventions && interventions.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: "primary.main", mb: 2 }}>
            {filterStatut === "ALL" 
              ? `Toutes les interventions (${filteredInterventions.length})`
              : `Interventions ${statusConfig[filterStatut]?.label || (filterStatut === "TERMINEE" ? "Terminées" : filterStatut)} (${filteredInterventions.length})`
            }
          </Typography>
        </Box>
      )}

      {!interventions || interventions.length === 0 ? (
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
            <BuildIcon sx={{ fontSize: 48, color: "text.secondary", opacity: 0.4 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}>
            Aucune intervention pour le moment
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Les interventions qui vous sont assignées apparaîtront ici.
          </Typography>
        </Card>
      ) : filteredInterventions.length === 0 ? (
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
            <BuildIcon sx={{ fontSize: 48, color: "text.secondary", opacity: 0.4 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}>
            Aucune intervention avec ce filtre
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Aucune intervention ne correspond au statut sélectionné.
          </Typography>
          <Button
            variant="outlined"
            onClick={() => setFilterStatut("ALL")}
            sx={{ borderRadius: 2 }}
          >
            Voir toutes les interventions
          </Button>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {filteredInterventions.map((intervention) => {
            const status = statusConfig[intervention.statut] || statusConfig.PLANIFIE

            return (
              <Grid item xs={12} sm={12} md={6} lg={4} key={intervention.id}>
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
                    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1.5, mb: 1.5 }}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ flex: 1, color: "primary.main", lineHeight: 1.3 }}
                      >
                        {intervention.titre}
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
                      {intervention.description}
                    </Typography>

                    {/* Info */}
                    <Stack spacing={1.5} sx={{ mb: 2, flex: 1 }}>
                      {intervention.dateDebut && (
                        <Stack direction="row" alignItems="center" spacing={0.75}>
                          <CalendarTodayIcon sx={{ fontSize: 16, color: "primary.main" }} />
                          <Box>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontSize: "0.7rem" }}>
                              Date début
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {new Date(intervention.dateDebut).toLocaleDateString("fr-FR")}
                            </Typography>
                          </Box>
                        </Stack>
                      )}

                      {intervention.dateFin && (
                        <Stack direction="row" alignItems="center" spacing={0.75}>
                          <CalendarTodayIcon sx={{ fontSize: 16, color: "success.main" }} />
                          <Box>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontSize: "0.7rem" }}>
                              Date fin prévue
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {new Date(intervention.dateFin).toLocaleDateString("fr-FR")}
                            </Typography>
                          </Box>
                        </Stack>
                      )}

                      {(intervention.localisation || intervention.equipement?.localisation) && (
                        <Stack direction="row" alignItems="flex-start" spacing={0.75}>
                          <RoomIcon sx={{ fontSize: 16, color: "primary.main", mt: 0.3 }} />
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="caption" color="text.secondary" sx={{ display: "block", fontSize: "0.7rem" }}>
                              Localisation
                            </Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
                              {intervention.localisation || intervention.equipement?.localisation}
                            </Typography>
                          </Box>
                        </Stack>
                      )}

                      {intervention.requirements && intervention.requirements.length > 0 && (
                        <Box>
                          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5, fontSize: "0.7rem" }}>
                            Compétences requises
                          </Typography>
                          <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.5}>
                            {intervention.requirements.slice(0, 3).map((req, idx) => (
                              <Chip
                                key={idx}
                                label={req}
                                size="small"
                                sx={{
                                  height: 22,
                                  fontSize: "0.7rem",
                                  backgroundColor: "rgba(10, 61, 98, 0.1)",
                                  color: "primary.main",
                                  fontWeight: 500,
                                }}
                              />
                            ))}
                            {intervention.requirements.length > 3 && (
                              <Chip
                                label={`+${intervention.requirements.length - 3}`}
                                size="small"
                                sx={{
                                  height: 22,
                                  fontSize: "0.7rem",
                                  backgroundColor: "rgba(10, 61, 98, 0.1)",
                                  color: "primary.main",
                                }}
                              />
                            )}
                          </Stack>
                        </Box>
                      )}
                    </Stack>

                    {/* Action Button */}
                    <Button
                      variant="outlined"
                      fullWidth
                      startIcon={<VisibilityIcon />}
                      onClick={() => handleViewDetails(intervention.id)}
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
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {selectedIntervention?.titre}
            </Typography>
            {selectedIntervention && (
              <Chip
                icon={statusConfig[selectedIntervention.statut]?.icon}
                label={statusConfig[selectedIntervention.statut]?.label || selectedIntervention.statut}
                color={statusConfig[selectedIntervention.statut]?.color}
                size="medium"
                sx={{ fontWeight: 600 }}
              />
            )}
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {selectedIntervention && (
            <Stack spacing={3}>
              {/* Description */}
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
                  Description
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {selectedIntervention.description}
                </Typography>
              </Box>

              <Divider />

              {/* Dates */}
              <Grid container spacing={2}>
                {selectedIntervention.dateDebut && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
                      Date de début
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {new Date(selectedIntervention.dateDebut).toLocaleString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Typography>
                  </Grid>
                )}

                {selectedIntervention.dateFin && (
                  <Grid item xs={12} sm={6}>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
                      Date de fin prévue
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {new Date(selectedIntervention.dateFin).toLocaleString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </Typography>
                  </Grid>
                )}

        
              </Grid>

              {/* Localisation */}
              {(selectedIntervention.localisation || selectedIntervention.equipement?.localisation) && (
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
                    Localisation
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <RoomIcon sx={{ fontSize: 20, color: "primary.main" }} />
                    <Typography variant="body1" sx={{ fontWeight: 500 }}>
                      {selectedIntervention.localisation || selectedIntervention.equipement?.localisation}
                    </Typography>
                  </Stack>
                </Box>
              )}

              {/* Requirements */}
              {selectedIntervention.requirements && selectedIntervention.requirements.length > 0 && (
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
                    Compétences requises
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                    {selectedIntervention.requirements.map((req, idx) => (
                      <Chip
                        key={idx}
                        label={req}
                        sx={{
                          backgroundColor: "rgba(10, 61, 98, 0.1)",
                          color: "primary.main",
                          fontWeight: 600,
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              )}

              {/* Équipement */}
              {selectedIntervention.equipement && (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    backgroundColor: "rgba(10, 61, 98, 0.04)",
                    border: "1px solid rgba(10, 61, 98, 0.1)",
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
                    Équipement à réparer
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
                    Type: {selectedIntervention.equipement.type|| "N/A"}
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
                    Code: {selectedIntervention.equipement.code || "N/A"}
                  </Typography>
                  {selectedIntervention.equipement.localisation && (
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <RoomIcon sx={{ fontSize: 16, color: "text.secondary" }} />
                      <Typography variant="body2" color="text.secondary">
                        {selectedIntervention.equipement.localisation}
                      </Typography>
                    </Stack>
                  )}
                </Paper>
              )}

              {/* Service Municipal */}
              {selectedIntervention.serviceMunicipal && (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    backgroundColor: "rgba(10, 61, 98, 0.04)",
                    border: "1px solid rgba(10, 61, 98, 0.1)",
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
                    Service Municipal à qui appartient l'équipement
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {selectedIntervention.serviceMunicipal.nom || "N/A"}
                  </Typography>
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

