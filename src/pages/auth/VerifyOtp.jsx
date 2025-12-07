import { useForm } from "react-hook-form";
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { verifyOtpApi } from "../../api/auth";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const location = useLocation();
  const emailFromState = location.state?.email || "";

  const onSubmit = async (data) => {
    try {
      await verifyOtpApi(data);
      toast.success("Mot de passe réinitialisé");
      navigate("/login");
    } catch (err) {
      console.error(err);
      toast.error("OTP invalide ou expiré");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Paper sx={{ p: 4, maxWidth: 400, width: "100%" }}>
        <Typography variant="h6" gutterBottom>
          Vérifier OTP
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Email"
            fullWidth
            margin="normal"
            defaultValue={emailFromState}
            {...register("email", { required: true })}
          />
          <TextField
            label="OTP"
            fullWidth
            margin="normal"
            {...register("otp", { required: true })}
          />
          <TextField
            label="Nouveau mot de passe"
            type="password"
            fullWidth
            margin="normal"
            {...register("newPassword", { required: true })}
          />
          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Valider
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
