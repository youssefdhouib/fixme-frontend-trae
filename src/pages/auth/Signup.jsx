"use client"

import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import { Box, Button, Paper, TextField, Typography, Container, Link, Divider } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { signupApi } from "../../api/auth"
import axiosInstance from "../../api/axios"
import { toast } from "react-toastify"
import logo from "../../assets/logo.png"

export default function Signup() {
  const { register, handleSubmit, watch } = useForm()
  const navigate = useNavigate()
  const [isTech, setIsTech] = useState(false)
  const email = watch("email")

  useEffect(() => {
    if (!email) return

    const check = async () => {
      try {
        const res = await axiosInstance.get("/admin/public/is-authorized", { params: { email } })
        setIsTech(res.data.isTech === true)
      } catch (e) {
        console.log("Impossible de vérifier email :", e)
      }
    }

    check()
  }, [email])

  const onSubmit = async (data) => {
    if (isTech && data.competences) {
      data.competences = data.competences
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean)
    } else {
      delete data.competences
    }

    try {
      await signupApi(data)
      toast.success("Compte créé 🎉")
      navigate("/login")
    } catch (err) {
      console.error(err)
      toast.error("Erreur lors de la création du compte")
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0A3D62 0%, #1B5E81 50%, #0ABDE3 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Box
            sx={{
              width: 80,
              height: 80,
              backgroundColor: "white",
              borderRadius: 2,
              p: 1.5,
              mb: 2,
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
            }}
          >
            <img
              src={logo || "/placeholder.svg"}
              alt="FixMe logo"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: "white", mb: 1 }}>
            FixMe
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255, 255, 255, 0.9)" }}>
            Smart City Maintenance Platform
          </Typography>
        </Box>

        <Paper
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
            Créer un compte
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Rejoignez la plateforme FixMe dès maintenant
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              label="Email"
              fullWidth
              margin="normal"
              placeholder="vous@example.com"
              variant="outlined"
              {...register("email", { required: "Email requis" })}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            <TextField
              label="Mot de passe"
              type="password"
              fullWidth
              margin="normal"
              placeholder="••••••••"
              variant="outlined"
              {...register("password", { required: "Mot de passe requis" })}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            <Box sx={{ display: "flex", gap: 1.5, mt: 2, mb: 2 }}>
              <TextField
                label="Nom"
                fullWidth
                variant="outlined"
                {...register("nom")}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
              <TextField
                label="Prénom"
                fullWidth
                variant="outlined"
                {...register("prenom")}
                sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
              />
            </Box>

            <TextField
              label="Adresse"
              fullWidth
              margin="normal"
              variant="outlined"
              {...register("adresse")}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            <TextField
              label="Téléphone"
              fullWidth
              margin="normal"
              variant="outlined"
              {...register("telephone")}
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
            />

            {isTech && (
              <>
                <Divider sx={{ my: 2 }} />
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
                  Profil Technicien
                </Typography>
                <TextField
                  label="Compétences (séparées par des virgules)"
                  fullWidth
                  margin="normal"
                  variant="outlined"
                  placeholder="Électricité, Plomberie, ..."
                  {...register("competences")}
                  sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
                />
              </>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                py: 1.2,
                borderRadius: 2,
                fontWeight: 600,
                fontSize: "1rem",
                textTransform: "none",
              }}
            >
              Créer un compte
            </Button>

            <Box sx={{ textAlign: "center", mt: 2.5 }}>
              <Typography variant="body2" color="text.secondary">
                Vous avez déjà un compte?{" "}
                <Link
                  component="button"
                  type="button"
                  onClick={() => navigate("/login")}
                  sx={{
                    fontWeight: 600,
                    textDecoration: "none",
                    color: "primary.main",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  Se connecter
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>

        <Typography
          variant="caption"
          sx={{
            textAlign: "center",
            display: "block",
            mt: 3,
            color: "rgba(255, 255, 255, 0.8)",
          }}
        >
          © 2025 FixMe. Smart City Maintenance Platform.
        </Typography>
      </Container>
    </Box>
  )
}
