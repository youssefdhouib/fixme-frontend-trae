import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button
} from "@mui/material";
import { useState, useEffect } from "react";

export default function CitoyenFormModal({ open, onClose, onSubmit, initialData }) {
  
  const defaultForm = {
    nom: "",
    prenom: "",
    email: "",
    adresse: "",
    telephone: ""
  };

  const [form, setForm] = useState(defaultForm);

  // 🟦 QUAND LE MODAL S’OUVRE -> charger initialData
useEffect(() => {
  if (open) {
    const newForm = initialData || defaultForm;

    // Empêche les re-renders en boucle → évite le warning
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm((prev) => {
      const same =
        JSON.stringify(prev) === JSON.stringify(newForm);

      return same ? prev : newForm;
    });
  }
}, [open, initialData]);


  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleClose = () => {
    setForm(defaultForm); // Réinitialiser proprement
    onClose();
  };

  const handleSubmit = () => {
    onSubmit(form);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {initialData ? "Modifier citoyen" : "Ajouter citoyen"}
      </DialogTitle>

      <DialogContent>
        <TextField name="nom"       label="Nom"       fullWidth margin="normal" value={form.nom}       onChange={handleChange}/>
        <TextField name="prenom"    label="Prénom"    fullWidth margin="normal" value={form.prenom}    onChange={handleChange}/>
        <TextField name="email"     label="Email"     fullWidth margin="normal" value={form.email}     onChange={handleChange}  disabled/>
        <TextField name="adresse"   label="Adresse"   fullWidth margin="normal" value={form.adresse}   onChange={handleChange}/>
        <TextField name="telephone" label="Téléphone" fullWidth margin="normal" value={form.telephone} onChange={handleChange}/>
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
