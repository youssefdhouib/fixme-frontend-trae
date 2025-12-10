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
  Badge,
} from "@mui/material"
import { useForm } from "react-hook-form"
import { soumettreDemandeApi } from "../../../api/demande"
import { toast } from "react-toastify"
import CloudUploadIcon from "@mui/icons-material/CloudUpload"
import { useState } from "react"

export default function SoumettreDemande() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const [photoPreview, setPhotoPreview] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDragging, setIsDragging] = useState(false);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => setPhotoPreview(event.target?.result)
    reader.readAsDataURL(file)
  }

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true)

      await soumettreDemandeApi({
        titre: data.titre,
        description: data.description,
        localisation: data.localisation,
        photo: data.photo?.[0],
      })

      toast.success("Demande soumise avec succès")
      reset()
      setPhotoPreview(null)
    } catch (err) {
      console.error(err)
      toast.error("Erreur lors de la soumission")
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
              fontSize: "1.5rem",
            }}
          >
            +
          </Box>
        </Badge>

        Soumettre une demande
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
              title="Détails de la demande"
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
                Merci de remplir soigneusement les informations. Une photo peut aider à accélérer le traitement.
              </Alert>

              <form onSubmit={handleSubmit(onSubmit)}>
                {/* TITRE */}
                <TextField
                  label="Titre de la demande"
                  fullWidth
                  margin="normal"
                  placeholder="Ex: Nids-de-poule, arbre tombé, éclairage cassé..."
                  {...register("titre", { required: "Le titre est requis" })}
                  error={!!errors.titre}
                  helperText={errors.titre?.message}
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
                  placeholder="Décrivez le problème clairement..."
                  {...register("description", { required: "La description est requise" })}
                  error={!!errors.description}
                  helperText={errors.description?.message}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      backgroundColor: "#f8f9fa",
                    },
                  }}
                />

                {/* LOCALISATION */}
                <TextField
                  label="Localisation"
                  fullWidth
                  margin="normal"
                  placeholder="Adresse ou point de repère"
                  {...register("localisation")}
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
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);

                      const file = e.dataTransfer.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (ev) => setPhotoPreview(ev.target.result);
                        reader.readAsDataURL(file);

                        // Mettre dans React Hook Form
                        const fakeEvent = { target: { files: [file] } };
                        register("photo").onChange(fakeEvent);
                      }
                    }}
                    onClick={() => document.getElementById("photo-input").click()}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      id="photo-input"
                      style={{ display: "none" }}
                      {...register("photo")}
                      onChange={handlePhotoChange}
                    />

                    <CloudUploadIcon sx={{ fontSize: 40, color: "primary.main" }} />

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
                      {/* Image */}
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

                      {/* Bouton supprimer */}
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
                          setPhotoPreview(null);
                          reset({ photo: null });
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
                      reset()
                      setPhotoPreview(null)
                    }}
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
                    {isSubmitting ? "Envoi..." : "Soumettre la demande"}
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
              top: 110, // ensures the box is visible while scrolling
              background: "linear-gradient(135deg, rgba(10,61,98,0.07), rgba(27,94,126,0.05))",
              border: "1px solid rgba(10,61,98,0.2)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: "primary.main" }}>
              Conseils pour votre demande
            </Typography>

            <Box
              component="ul"
              sx={{ pl: 2, "& li": { mb: 1.3, fontSize: "0.95rem", color: "text.secondary" } }}
            >
              <li>Décrivez le problème avec précision</li>
              <li>Indiquez la localisation exacte</li>
              <li>Ajoutez une photo si possible</li>
              <li>Évitez les informations inutiles</li>
              <li>Vérifiez avant de soumettre</li>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
