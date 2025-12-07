import { useForm } from "react-hook-form";
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { resetPasswordApi } from "../../api/auth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await resetPasswordApi(data);
      toast.success("OTP envoyé par email");
      navigate("/verify-otp", { state: { email: data.email } });
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de l'envoi de l'OTP");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Paper sx={{ p: 4, maxWidth: 400, width: "100%" }}>
        <Typography variant="h6" gutterBottom>
          Réinitialiser le mot de passe
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            {...register("email", { required: true })}
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Envoyer OTP
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
