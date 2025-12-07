import { useForm } from "react-hook-form";
import { Box, Button, Paper, TextField, Typography, Link } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../../api/auth";
import { toast } from "react-toastify";
import useAuthStore from "../../store/authStore";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const onSubmit = async (data) => {
    try {
      const res = await loginApi(data);

      const token = res.data.token;
      const user = res.data.user;   // ▶️ email, role, profileId

      console.log("Backend user:", user);

      // Enregistrer dans Zustand
      login(token, user);

      toast.success("Connexion réussie ✔");

      // Redirection dynamique
      navigate("/redirect");

    } catch (err) {
      console.error(err);
      toast.error("Email ou mot de passe incorrect ❌");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1A5276 0%, #2980B9 50%, #AED6F1 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Paper sx={{ p: 4, maxWidth: 420, width: "100%" }}>
        <Typography variant="h5" gutterBottom>
          Connexion – FixMe
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Connectez-vous pour accéder à votre espace.
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            {...register("email", { required: true })}
          />
          <TextField
            label="Mot de passe"
            type="password"
            fullWidth
            margin="normal"
            {...register("password", { required: true })}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2, mb: 1 }}
          >
            Se connecter
          </Button>

          <Box display="flex" justifyContent="space-between" mt={1}>
            <Link component="button" onClick={() => navigate("/signup")}>
              Créer un compte
            </Link>
            <Link component="button" onClick={() => navigate("/reset-password")}>
              Mot de passe oublié ?
            </Link>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}
