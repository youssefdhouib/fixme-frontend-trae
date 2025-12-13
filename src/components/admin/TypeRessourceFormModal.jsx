// src/components/admin/TypeRessourceFormModal.jsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button
} from "@mui/material";
import { useState, useEffect } from "react";

export default function TypeRessourceFormModal({ open, onClose, onSubmit, initialData }) {
  const defaultForm = { nom: "" };
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (open) setForm(initialData || defaultForm);
  }, [open, initialData]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleClose = () => { setForm(defaultForm); onClose(); };
  const handleSubmit = () => { onSubmit(form); };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initialData ? "Modifier Type de ressource" : "Ajouter Type de ressource"}</DialogTitle>

      <DialogContent>
        <TextField
          name="nom"
          label="Nom"
          fullWidth
          margin="normal"
          value={form.nom}
          onChange={handleChange}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Annuler</Button>
        <Button variant="contained" onClick={handleSubmit}>{initialData ? "Modifier" : "Créer"}</Button>
      </DialogActions>
    </Dialog>
  );
}
