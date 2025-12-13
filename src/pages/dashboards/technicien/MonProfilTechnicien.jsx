"use client"

import {
  Box,
  TextField,
  Button,
  CircularProgress,
  Typography,
  Divider,
  Avatar,
  Grid,
  Card,
  CardContent,
  Alert,
  Paper,
  Badge,
  Chip,
  Stack,
} from "@mui/material"
import PersonIcon from "@mui/icons-material/Person"
import { useEffect, useState } from "react"
import { getTechnicienByIdApi, updateTechnicienApi } from "../../../api/techniciens"
import useAuthStore from "../../../store/authStore"
import { toast } from "react-toastify"
import EmailIcon from "@mui/icons-material/Email"
import LocationOnIcon from "@mui/icons-material/LocationOn"
import PhoneIcon from "@mui/icons-material/Phone"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import CancelIcon from "@mui/icons-material/Cancel"

export default function MonProfilTechnicien() {
  const technicienId = useAuthStore((state) => state.id)

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    telephone: "",
    disponible: true,
    competences: [],
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getTechnicienByIdApi(technicienId)
        setForm({
          nom: res.data.nom || "",
          prenom: res.data.prenom || "",
          email: res.data.email || "",
          adresse: res.data.adresse || "",
          telephone: res.data.telephone || "",
          disponible: res.data.disponible !== undefined ? res.data.disponible : true,
          competences: res.data.competences || [],
        })
      } catch {
        toast.error("Erreur chargement du profil")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [technicienId])

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSave = async () => {
    try {
      setSaving(true)
      await updateTechnicienApi(technicienId, {
        nom: form.nom,
        prenom: form.prenom,
        adresse: form.adresse,
        telephone: form.telephone,
        // disponible and competences are not included - they are read-only for technicien
      })

      toast.success("Profil mis à jour")
    } catch {
      toast.error("Erreur mise à jour du profil")
    } finally {
      setSaving(false)
    }
  }

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    )

  return (
    <Box sx={{ width: "100%", mx: "auto", maxWidth: "1400px" }}>
      {/* HEADER */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: "primary.main",
            letterSpacing: "-0.5px",
            display: "flex",
            alignItems: "center",
            gap: 1.2,
          }}
        >
          <Badge
            badgeContent={""}
            color="primary"
            overlap="circular"
            sx={{
              "& .MuiBadge-badge": {
                width: 10,
                height: 10,
                minWidth: 0,
                p: 0,
                borderRadius: "50%",
              },
            }}
          >
            <PersonIcon sx={{ fontSize: 30, color: "primary.main" }} />
          </Badge>
          Mon Profil
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Gérez vos informations personnelles et professionnelles
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* LEFT SIDEBAR */}
        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
          }}
        >
          <Paper
            sx={{
              width: "100%",
              borderRadius: 4,
              overflow: "hidden",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            }}
          >
            {/* Banner */}
            <Box
              sx={{
                height: 90,
                background: "linear-gradient(135deg, #0a3d62, #1b5e7e)",
              }}
            />

            {/* Avatar */}
            <Box sx={{ textAlign: "center", mt: -5 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  mx: "auto",
                  fontSize: "2rem",
                  fontWeight: 700,
                  backgroundColor: "primary.main",
                  border: "3px solid white",
                  boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
                }}
              >
                {form.prenom?.[0]?.toUpperCase()}
              </Avatar>

              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1 }}>
                {form.prenom} {form.nom}
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 0.5,
                  mt: 0.5,
                }}
              >
                <EmailIcon sx={{ fontSize: 14 }} /> {form.email}
              </Typography>

              {/* Disponibilité Badge */}
              <Chip
                icon={form.disponible ? <CheckCircleIcon /> : <CancelIcon />}
                label={form.disponible ? "Disponible" : "Indisponible"}
                color={form.disponible ? "success" : "default"}
                size="small"
                sx={{ mt: 1.5 }}
              />
            </Box>

            <Divider sx={{ my: 1.5 }} />

            {/* DETAILS BLOCK */}
            <Box
              sx={{
                px: 2,
                pb: 2,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              {/* PHONE */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <PhoneIcon sx={{ fontSize: 20, color: "primary.main" }} />
                <Typography variant="caption" color="text.secondary">
                  Téléphone
                </Typography>
                <Typography sx={{ fontWeight: 600 }}>{form.telephone || "—"}</Typography>
              </Box>

              {/* ADDRESS */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <LocationOnIcon sx={{ fontSize: 20, color: "primary.main" }} />
                <Typography variant="caption" color="text.secondary">
                  Adresse
                </Typography>
                <Typography sx={{ fontWeight: 600 }}>{form.adresse || "—"}</Typography>
              </Box>

              {/* COMPETENCES */}
              {form.competences && form.competences.length > 0 && (
                <Box sx={{ width: "100%", mt: 1 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: "block" }}>
                    Compétences
                  </Typography>
                  <Stack direction="row" spacing={0.5} flexWrap="wrap" justifyContent="center" gap={0.5}>
                    {form.competences.map((comp, idx) => (
                      <Chip key={idx} label={comp} size="small" sx={{ fontSize: "0.7rem" }} />
                    ))}
                  </Stack>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* RIGHT FORM */}
        <Grid item xs={12} md={8}>
          <Card sx={{ borderRadius: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
            <Box
              sx={{
                p: 3,
                borderBottom: "1px solid #e0e0e0",
                background: "rgba(10,61,98,0.04)",
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>
                Informations personnelles
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Vous pouvez modifier vos informations ici
              </Typography>
            </Box>

            <CardContent sx={{ p: 4 }}>
              <Alert severity="info" sx={{ mb: 3 }}>
                Votre email ne peut pas être modifié.
              </Alert>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField label="Nom" name="nom" fullWidth value={form.nom} onChange={handleChange} />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField label="Prénom" name="prenom" fullWidth value={form.prenom} onChange={handleChange} />
                </Grid>

                <Grid item xs={12}>
                  <TextField label="Email" fullWidth disabled value={form.email} />
                </Grid>

                <Grid item xs={12}>
                  <TextField label="Adresse" name="adresse" fullWidth value={form.adresse} onChange={handleChange} />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    label="Téléphone"
                    name="telephone"
                    fullWidth
                    value={form.telephone}
                    onChange={handleChange}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: "1px solid #e0e0e0",
                      backgroundColor: "#f8f9fa",
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Disponibilité
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CheckCircleIcon sx={{ color: form.disponible ? "success.main" : "text.disabled" }} />
                      <Typography variant="body2">
                        {form.disponible ? "Disponible" : "Indisponible pour de nouvelles interventions"}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: "1px solid #e0e0e0",
                      backgroundColor: "#f8f9fa",
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Compétences
                    </Typography>
                    {form.competences.length > 0 ? (
                      <Stack direction="row" spacing={0.5} flexWrap="wrap" gap={0.5}>
                        {form.competences.map((comp, idx) => (
                          <Chip
                            key={idx}
                            label={comp}
                            size="small"
                            color="primary"
                          />
                        ))}
                      </Stack>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        Aucune compétence enregistrée
                      </Typography>
                    )}
                  </Box>
                </Grid>
              </Grid>

              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 4 }}>
                <Button variant="outlined" onClick={() => window.location.reload()}>
                  Annuler
                </Button>

                <Button
                  variant="contained"
                  onClick={handleSave}
                  disabled={saving}
                  sx={{
                    px: 4,
                    background: "linear-gradient(135deg,#0a3d62,#1b5e7e)",
                  }}
                >
                  {saving ? "Enregistrement..." : "Enregistrer"}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

