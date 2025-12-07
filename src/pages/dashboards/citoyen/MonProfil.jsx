import {
  Card,
  CardHeader,
  CardContent,
  TextField,
  Button,
  Box,
  CircularProgress,
  Typography,
  Divider
} from "@mui/material";

import { useEffect, useState } from "react";
import { getCitoyenByIdApi, updateCitoyenApi } from "../../../api/citoyen";
import useAuthStore from "../../../store/authStore";
import { toast } from "react-toastify";

export default function MonProfil() {

  // ✅ FIX — use id from store (because there is no user object)
  const citoyenId = useAuthStore((state) => state.id);

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    telephone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    console.log("Citoyen ID from store →", citoyenId);

    if (!citoyenId) {
      console.warn("⚠ No citizen ID found — cannot load profile");
      setLoading(false);
      return;
    }

    const load = async () => {
      try {
        const res = await getCitoyenByIdApi(citoyenId);

        setForm({
          nom: res.data.nom || "",
          prenom: res.data.prenom || "",
          email: res.data.email || "",
          adresse: res.data.adresse || "",
          telephone: res.data.telephone || "",
        });
      } catch (err) {
        console.error(err);
        toast.error("Erreur chargement du profil ❌");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [citoyenId]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSave = async () => {
    try {
      setSaving(true);

      await updateCitoyenApi(citoyenId, {
        nom: form.nom,
        prenom: form.prenom,
        adresse: form.adresse,
        telephone: form.telephone,
      });

      toast.success("Profil mis à jour ✔");
    } catch (err) {
      console.error(err);
      toast.error("Erreur mise à jour ❌");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={4}>
      <Card
        sx={{
          width: "100%",
          maxWidth: 600,
          p: 3,
          borderRadius: 4,
          boxShadow: "0px 4px 20px rgba(0,0,0,0.08)"
        }}
      >
        <CardHeader title="Mon profil" sx={{ textAlign: "center", mb: 1 }} />
        <Divider sx={{ mb: 3 }} />

        <CardContent>
          {loading ? (
            <Box textAlign="center" py={3}>
              <CircularProgress />
              <Typography mt={2} color="text.secondary">
                Chargement...
              </Typography>
            </Box>
          ) : (
            <Box display="flex" flexDirection="column" gap={2}>
              <TextField name="nom" label="Nom" fullWidth value={form.nom} onChange={handleChange} />
              <TextField name="prenom" label="Prénom" fullWidth value={form.prenom} onChange={handleChange} />

              <TextField
                name="email"
                label="Email"
                fullWidth
                value={form.email}
                disabled
                helperText="L'email ne peut pas être modifié"
              />

              <TextField name="adresse" label="Adresse" fullWidth value={form.adresse} onChange={handleChange} />
              <TextField name="telephone" label="Téléphone" fullWidth value={form.telephone} onChange={handleChange} />

              <Box textAlign="right" mt={2}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleSave}
                  disabled={saving}
                  sx={{
                    px: 4,
                    py: 1.2,
                    borderRadius: 3,
                    background: "linear-gradient(45deg, #1A5276, #2980B9)",
                    "&:hover": { background: "linear-gradient(45deg, #154360, #2471A3)" }
                  }}
                >
                  {saving ? "Enregistrement..." : "Enregistrer"}
                </Button>
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
