"use client"

import {
  Card,
  CardHeader,
  CardContent,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  Grid,
  Paper,
  Divider,
  CircularProgress,
} from "@mui/material"
import { useForm } from "react-hook-form"
import { createReclamationApi } from "../../../api/techniciens"
import { toast } from "react-toastify"
import CloudUploadIcon from "@mui/icons-material/CloudUpload"
import { useState } from "react"
import useAuthStore from "../../../store/authStore"
import ReportProblemIcon from "@mui/icons-material/ReportProblem"

export default function SoumettreReclamation() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const [photoPreview, setPhotoPreview] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const { id: technicienId } = useAuthStore()

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => setPhotoPreview(event.target?.result)
    reader.readAsDataURL(file)
  }

  const onSubmit = async (data) => {
    if (!technicienId) {
      toast.error("Erreur: ID technicien non trouvé")
      return
    }

    try {
      setIsSubmitting(true)

      const formData = new FormData()
      formData.append("titre", data.titre)
      formData.append("description", data.description)
      if (data.photo?.[0]) {
        formData.append("photo", data.photo[0])
      }

      await createReclamationApi(technicienId, formData)

      toast.success("Réclamation soumise avec succès")
      reset()
      setPhotoPreview(null)
    } catch (err) {
      console.error(err)
      toast.error(err.response?.data?.message || "Erreur lors de la soumission")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Box sx={{ width: "100%", mx: "auto" }}>
      {/* TITLE */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
          color: "primary.main",
          letterSpacing: "-0.5px",
          display: "flex",
          alignItems: "center",
          gap: 1.2,
          mb: 4,
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            background: "linear-gradient(135deg, #0a3d62, #1b5e7e)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
          }}
        >
          <ReportProblemIcon sx={{ fontSize: 24 }} />
        </Box>
        Soumettre une réclamation
      </Typography>

      <Grid container spacing={3} alignItems="flex-start">
        {/* LEFT : FORM */}
        <Grid item xs={12} md={8}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            <CardHeader
              title="Détails de la réclamation"
              titleTypographyProps={{ variant: "h6", sx: { fontWeight: 700 } }}
              sx={{
                background: "linear-gradient(135deg, rgba(10,61,98,0.05), rgba(27,94,126,0.03))",
                borderBottom: "1px solid #e0e0e0",
              }}
            />

            <CardContent sx={{ pt: 3 }}>
              <Alert
                severity="info"
                sx={{
                  mb: 3,
                  borderRadius: 2,
                  backgroundColor: "rgba(10, 61, 98, 0.1)",
                  color: "primary.main",
                  border: "1px solid rgba(10, 61, 98, 0.25)",
                }}
              >
                Utilisez ce formulaire pour signaler un problème rencontré lors d'une intervention ou pour
                toute autre réclamation liée à votre travail.
              </Alert>

              {isSubmitting && (
                <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                  <CircularProgress size={24} />
                </Box>
              )}

              <form onSubmit={handleSubmit(onSubmit)}>
                {/* TITRE */}
                <TextField
                  label="Titre de la réclamation"
                  fullWidth
                  margin="normal"
                  placeholder="Ex: Problème d'accès, matériel manquant..."
                  {...register("titre", { required: "Le titre est requis" })}
                  error={!!errors.titre}
                  helperText={errors.titre?.message}
                  disabled={isSubmitting}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: "#f8f9fa",
                    },
                  }}
                />

                {/* DESCRIPTION */}
                <TextField
                  label="Description détaillée"
                  fullWidth
                  multiline
                  rows={5}
                  margin="normal"
                  placeholder="Décrivez le problème ou la réclamation clairement..."
                  {...register("description", { required: "La description est requise" })}
                  error={!!errors.description}
                  helperText={errors.description?.message}
                  disabled={isSubmitting}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: "#f8f9fa",
                    },
                  }}
                />

                {/* UPLOAD PHOTO */}
                <Box sx={{ mt: 3, mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5 }}>
                    Ajouter une photo (optionnel)
                  </Typography>

                  <Paper
                    variant="outlined"
                    sx={{
                      p: 3,
                      textAlign: "center",
                      borderRadius: 2,
                      backgroundColor: isDragging ? "rgba(10,61,98,0.10)" : "#f8f9fa",
                      border: isDragging ? "2px dashed #1b5e7e" : "2px dashed #0a3d62",
                      cursor: "pointer",
                      transition: "0.3s",
                      opacity: isSubmitting ? 0.6 : 1,
                    }}
                    onDragOver={(e) => {
                      e.preventDefault()
                      if (!isSubmitting) setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault()
                      setIsDragging(false)
                      if (isSubmitting) return

                      const file = e.dataTransfer.files?.[0]
                      if (file) {
                        const reader = new FileReader()
                        reader.onload = (ev) => setPhotoPreview(ev.target.result)
                        reader.readAsDataURL(file)

                        const fakeEvent = { target: { files: [file] } }
                        register("photo").onChange(fakeEvent)
                      }
                    }}
                    onClick={() => !isSubmitting && document.getElementById("photo-input").click()}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      id="photo-input"
                      style={{ display: "none" }}
                      {...register("photo")}
                      onChange={handlePhotoChange}
                      disabled={isSubmitting}
                    />

                    <CloudUploadIcon sx={{ fontSize: 40, color: "primary.main", mb: 1 }} />

                    <Typography>
                      {isDragging ? "Relâchez pour déposer l'image" : "Cliquez ou glissez-déposez une photo ici"}
                    </Typography>

                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      Formats : JPG • PNG • GIF • Max 5MB
                    </Typography>
                  </Paper>
                </Box>

                {/* PREVIEW IMAGE */}
                {photoPreview && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      Aperçu :
                    </Typography>

                    <Box
                      sx={{
                        position: "relative",
                        display: "inline-block",
                        mt: 1,
                      }}
                    >
                      <Box
                        component="img"
                        src={photoPreview}
                        sx={{
                          maxHeight: 200,
                          maxWidth: "100%",
                          borderRadius: 2,
                          border: "1px solid #ddd",
                        }}
                      />

                      <Box
                        sx={{
                          position: "absolute",
                          top: 8,
                          right: 8,
                          width: 28,
                          height: 28,
                          backgroundColor: "rgba(255,255,255,0.9)",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                          transition: "0.2s",
                          "&:hover": { backgroundColor: "white", transform: "scale(1.1)" },
                        }}
                        onClick={() => {
                          if (!isSubmitting) {
                            setPhotoPreview(null)
                            reset({ photo: null })
                          }
                        }}
                      >
                        ❌
                      </Box>
                    </Box>
                  </Box>
                )}

                <Divider sx={{ my: 3 }} />

                {/* ACTION BUTTONS */}
                <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      if (!isSubmitting) {
                        reset()
                        setPhotoPreview(null)
                      }
                    }}
                    disabled={isSubmitting}
                    sx={{ px: 3, borderRadius: 2 }}
                  >
                    Réinitialiser
                  </Button>

                  <Button
                    variant="contained"
                    type="submit"
                    disabled={isSubmitting}
                    sx={{
                      px: 4,
                      borderRadius: 2,
                      fontWeight: 600,
                      background: "linear-gradient(135deg, #0a3d62, #1b5e7e)",
                      "&:hover": {
                        boxShadow: "0 8px 20px rgba(10,61,98,0.3)",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    {isSubmitting ? "Envoi..." : "Soumettre la réclamation"}
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </Grid>

        {/* RIGHT : CONSEILS */}
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              position: "sticky",
              top: 110,
              background: "linear-gradient(135deg, rgba(10,61,98,0.07), rgba(27,94,126,0.05))",
              border: "1px solid rgba(10,61,98,0.2)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "primary.main" }}>
              Conseils pour votre réclamation
            </Typography>

            <Box component="ul" sx={{ pl: 2, "& li": { mb: 1.3, fontSize: "0.95rem", color: "text.secondary" } }}>
              <li>Décrivez le problème avec précision</li>
              <li>Indiquez le contexte de l'intervention</li>
              <li>Ajoutez une photo si possible</li>
              <li>Mentionnez l'urgence si nécessaire</li>
              <li>Vérifiez avant de soumettre</li>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

