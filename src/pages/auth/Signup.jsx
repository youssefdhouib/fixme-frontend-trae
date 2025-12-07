import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { signupApi } from "../../api/auth";
import axiosInstance from "../../api/axios";
import { toast } from "react-toastify";

export default function Signup() {
  const { register, handleSubmit, watch } = useForm();
  const navigate = useNavigate();

  const [isTech, setIsTech] = useState(false);

  const email = watch("email");

  useEffect(() => {
    if (!email) return;

    const check = async () => {
      try {
        const res = await axiosInstance.get(
          "/admin/public/is-authorized",
          { params: { email } }
        );

        // Si cet email est un TECHNICIEN autorisé → afficher compétences
        setIsTech(res.data.isTech === true);
      } catch (e) {
        console.log("Impossible de vérifier email :", e);
      }
    };

    check();
  }, [email]);

  const onSubmit = async (data) => {
    if (isTech && data.competences) {
      data.competences = data.competences
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);
    } else {
      delete data.competences;
    }

    try {
      await signupApi(data);
      toast.success("Compte créé 🎉");
      navigate("/login");
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la création du compte");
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
        p: 2
      }}
    >
      <Paper sx={{ p: 4, maxWidth: 500, width: "100%" }}>
        <Typography variant="h5" gutterBottom>
          Inscription – FixMe
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={2}>
          Votre rôle sera attribué automatiquement.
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

          <Box display="flex" gap={2}>
            <TextField label="Nom" fullWidth margin="normal" {...register("nom")} />
            <TextField label="Prénom" fullWidth margin="normal" {...register("prenom")} />
          </Box>

          <TextField
            label="Adresse"
            fullWidth
            margin="normal"
            {...register("adresse")}
          />

          <TextField
            label="Téléphone"
            fullWidth
            margin="normal"
            {...register("telephone")}
          />

          {/* Champ visible seulement si technicien autorisé */}
          {isTech && (
            <TextField
              label="Compétences (séparées par des virgules)"
              fullWidth
              margin="normal"
              {...register("competences")}
            />
          )}

          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Créer un compte
          </Button>

          <Button fullWidth sx={{ mt: 1 }} onClick={() => navigate("/login")}>
            J’ai déjà un compte
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
