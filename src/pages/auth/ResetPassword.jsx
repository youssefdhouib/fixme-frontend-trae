"use client"

import { useForm } from "react-hook-form"
import { Box, Button, TextField, Typography, Container, Card, InputAdornment, Alert } from "@mui/material"
import { resetPasswordApi } from "../../api/auth"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"
import EmailIcon from "@mui/icons-material/Email"

export default function ResetPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    try {
      await resetPasswordApi(data)
      toast.success("OTP envoyé par email")
      navigate("/verify-otp", { state: { email: data.email } })
    } catch (err) {
      console.error(err)
      toast.error("Erreur lors de l'envoi de l'OTP")
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0a3d62 0%, #1b5e7e 100%)",
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
            overflow: "hidden",
            background: "white",
          }}
        >
          {/* Header section with gradient */}
          <Box
            sx={{
              background: "linear-gradient(135deg, #0a3d62 0%, #1b5e7e 100%)",
              p: 4,
              textAlign: "center",
              color: "white",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 1,
              }}
            >
              Réinitialiser le mot de passe
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Entrez votre email pour recevoir un code OTP
            </Typography>
          </Box>

          {/* Form content */}
          <Box sx={{ p: 4 }}>
            <Alert
              severity="info"
              sx={{
                mb: 3,
                borderRadius: 2,
                backgroundColor: "rgba(10, 61, 98, 0.08)",
                color: "primary.main",
                border: "1px solid rgba(10, 61, 98, 0.2)",
              }}
            >
              Un code OTP sera envoyé à votre adresse email pour vérifier votre identité.
            </Alert>

            <form onSubmit={handleSubmit(onSubmit)}>
              <TextField
                label="Email"
                fullWidth
                margin="normal"
                placeholder="exemple@email.com"
                {...register("email", {
                  required: "L'email est requis",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Email invalide",
                  },
                })}
                error={!!errors.email}
                helperText={errors.email?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: "primary.main", mr: 1 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    backgroundColor: "#f8f9fa",
                    transition: "all 0.3s",
                    "&:hover": {
                      backgroundColor: "#f0f2f5",
                    },
                    "&.Mui-focused": {
                      backgroundColor: "white",
                    },
                  },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  mt: 3,
                  py: 1.5,
                  borderRadius: 2,
                  fontSize: "1rem",
                  fontWeight: 600,
                  background: "linear-gradient(135deg, #0a3d62 0%, #1b5e7e 100%)",
                  transition: "all 0.3s",
                  "&:hover": {
                    boxShadow: "0 8px 20px rgba(10, 61, 98, 0.3)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Envoyer le code OTP
              </Button>

              {/* Link to login */}
              <Box sx={{ textAlign: "center", mt: 3 }}>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Vous vous souvenez de votre mot de passe?{" "}
                  <Typography
                    component="span"
                    onClick={() => navigate("/login")}
                    sx={{
                      color: "primary.main",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.2s",
                      "&:hover": {
                        textDecoration: "underline",
                        color: "#1b5e7e",
                      },
                    }}
                  >
                    Se connecter
                  </Typography>
                </Typography>
              </Box>
            </form>
          </Box>
        </Card>
      </Container>
    </Box>
  )
}
