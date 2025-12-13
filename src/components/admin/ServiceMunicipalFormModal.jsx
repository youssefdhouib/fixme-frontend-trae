// src/components/admin/ServiceMunicipalFormModal.jsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
} from "@mui/material";
import { useEffect, useState } from "react";

const DEFAULT_FORM = {
  nom: "",
  description: "",
};

export default function ServiceMunicipalFormModal({
  open,
  onClose,
  onSubmit,
  initialData,
  submitting = false, // optional prop to show parent loading state
}) {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open) {
      setForm(initialData ? { ...initialData } : DEFAULT_FORM);
      setError(null);
    }
  }, [open, initialData]);

  const handleChange = (e) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.nom || !form.nom.trim()) {
      setError("Le nom du service est requis.");
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setError(null);
    onSubmit({
      nom: form.nom.trim(),
      description: form.description?.trim() || "",
    });
  };

  const handleClose = () => {
    setForm(DEFAULT_FORM);
    setError(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {initialData ? "Modifier service municipal" : "Ajouter service municipal"}
      </DialogTitle>

      <DialogContent>
        {error && (
          <Box mb={2}>
            <Alert severity="error">{error}</Alert>
          </Box>
        )}

        <TextField
          name="nom"
          label="Nom"
          fullWidth
          margin="normal"
          value={form.nom}
          onChange={handleChange}
          autoFocus
        />

        <TextField
          name="description"
          label="Description (optionnel)"
          fullWidth
          margin="normal"
          multiline
          minRows={3}
          value={form.description}
          onChange={handleChange}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={submitting}>
          Annuler
        </Button>
        <Button variant="contained" onClick={handleSubmit} disabled={submitting}>
          {initialData ? (submitting ? "Modification..." : "Modifier") : (submitting ? "Création..." : "Créer")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
