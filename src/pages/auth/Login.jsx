"use client"

import { useForm } from "react-hook-form"
import { Box, Button, Paper, TextField, Typography, Link, Container } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { loginApi } from "../../api/auth"
import { toast } from "react-toastify"
import useAuthStore from "../../store/authStore"
import logo from "../../assets/logo.png"

export default function Login() {
  const { register, handleSubmit } = useForm()
  const navigate = useNavigate()
  const { login } = useAuthStore()

  const onSubmit = async (data) => {
    try {
      const res = await loginApi(data)

      const token = res.data.token
      const user = res.data.user

      console.log("Backend user:", user)

      login(token, user)

      toast.success("Connexion réussie ✔")

      navigate("/redirect")
    } catch (err) {
      console.error(err)
      toast.error("Email ou mot de passe incorrect ❌")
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
            backdropFilter: "blur(10px)",
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 1, color: "primary.main" }}>
            Se connecter
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Accédez à votre espace FixMe
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              label="Email"
              fullWidth
              margin="normal"
              placeholder="vous@example.com"
              variant="outlined"
              {...register("email", { required: "Email requis" })}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
              }}
            />
            <TextField
              label="Mot de passe"
              type="password"
              fullWidth
              margin="normal"
              placeholder="••••••••"
              variant="outlined"
              {...register("password", { required: "Mot de passe requis" })}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
              }}
            />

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
              Se connecter
            </Button>

            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2.5, gap: 1 }}>
              <Link
                component="button"
                type="button"
                onClick={() => navigate("/signup")}
                sx={{
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  textDecoration: "none",
                  color: "primary.main",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Créer un compte
              </Link>
              <Link
                component="button"
                type="button"
                onClick={() => navigate("/reset-password")}
                sx={{
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  textDecoration: "none",
                  color: "primary.main",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                Mot de passe oublié ?
              </Link>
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
