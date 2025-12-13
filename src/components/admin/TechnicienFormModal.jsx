import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button
} from "@mui/material";
import { useState, useEffect } from "react";

export default function TechnicienFormModal({ open, onClose, onSubmit, initialData }) {

  const defaultForm = {
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    adresse: "",
    disponible: true,
    competences: ""
  };

  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (open) {
      // Load initial data or default
      const newForm = initialData 
        ? { ...initialData, competences: initialData.competences?.join(",") || "" } 
        : defaultForm;
      setForm(newForm);
    }
  }, [open, initialData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleClose = () => {
    setForm(defaultForm);
    onClose();
  };

  const handleSubmit = () => {
    // Convert competences from comma string to array
    const payload = { ...form, competences: form.competences.split(",").map(c => c.trim()) };
    onSubmit(payload);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initialData ? "Modifier Technicien" : "Ajouter Technicien"}</DialogTitle>

      <DialogContent>
        <TextField name="nom" label="Nom" fullWidth margin="normal" value={form.nom} onChange={handleChange}/>
        <TextField name="prenom" label="Prénom" fullWidth margin="normal" value={form.prenom} onChange={handleChange}/>
        <TextField name="email" label="Email" fullWidth margin="normal" type="email" value={form.email} onChange={handleChange}/>
        <TextField name="telephone" label="Téléphone" fullWidth margin="normal" value={form.telephone} onChange={handleChange}/>
        <TextField name="adresse" label="Adresse" fullWidth margin="normal" value={form.adresse} onChange={handleChange}/>
        <TextField name="competences" label="Compétences (séparées par des virgules)" fullWidth margin="normal" value={form.competences} onChange={handleChange}/>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Annuler</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {initialData ? "Modifier" : "Créer"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
