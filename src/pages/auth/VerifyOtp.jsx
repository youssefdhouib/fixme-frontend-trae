"use client"

import { useForm } from "react-hook-form"
import { Box, Button, TextField, Typography, Container, Card, InputAdornment, Alert } from "@mui/material"
import { verifyOtpApi } from "../../api/auth"
import { toast } from "react-toastify"
import { useLocation, useNavigate } from "react-router-dom"
import EmailIcon from "@mui/icons-material/Email"
import LockIcon from "@mui/icons-material/Lock"
import VpnKeyIcon from "@mui/icons-material/VpnKey"

export default function VerifyOtp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const navigate = useNavigate()
  const location = useLocation()
  const emailFromState = location.state?.email || ""

  const onSubmit = async (data) => {
    try {
      await verifyOtpApi(data)
      toast.success("Mot de passe réinitialisé")
      navigate("/login")
    } catch (err) {
      console.error(err)
      toast.error("OTP invalide ou expiré")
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
          <Box
            sx={{
              background: "linear-gradient(135deg, #0a3d62 0%, #1b5e7e 100%)",
              p: 4,
              textAlign: "center",
              color: "white",
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <VpnKeyIcon sx={{ fontSize: 30 }} />
            </Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mb: 1,
              }}
            >
              Vérifier le code OTP
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Entrez le code de vérification envoyé à votre email
            </Typography>
          </Box>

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
              Veuillez vérifier votre email et entrer le code OTP reçu
            </Alert>

            <form onSubmit={handleSubmit(onSubmit)}>
              <TextField
                label="Email"
                fullWidth
                margin="normal"
                defaultValue={emailFromState}
                placeholder="exemple@email.com"
                disabled
                {...register("email", { required: true })}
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
                    "&.Mui-disabled": {
                      backgroundColor: "#f0f2f5",
                    },
                  },
                }}
              />

              <TextField
                label="Code OTP"
                fullWidth
                margin="normal"
                placeholder="000000"
                {...register("otp", {
                  required: "Le code OTP est requis",
                  minLength: {
                    value: 6,
                    message: "Le code OTP doit contenir au moins 6 caractères",
                  },
                })}
                error={!!errors.otp}
                helperText={errors.otp?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <VpnKeyIcon sx={{ color: "primary.main", mr: 1 }} />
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

              <TextField
                label="Nouveau mot de passe"
                type="password"
                fullWidth
                margin="normal"
                placeholder="••••••••"
                {...register("newPassword", {
                  required: "Le mot de passe est requis",
                  minLength: {
                    value: 8,
                    message: "Le mot de passe doit contenir au moins 8 caractères",
                  },
                })}
                error={!!errors.newPassword}
                helperText={errors.newPassword?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: "primary.main", mr: 1 }} />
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
                Vérifier et réinitialiser
              </Button>

              <Box sx={{ textAlign: "center", mt: 3 }}>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Vous vous souvenez du code?{" "}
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
