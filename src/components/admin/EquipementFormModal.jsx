import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem
} from "@mui/material";
import { useState, useEffect } from "react";
import { ETAT_EQUIPEMENT } from "./etatEquipementType"; // ✅ correct path

export default function EquipementFormModal({ open, onClose, onSubmit, initialData }) {

  const defaultForm = {
    type: "",
    localisation: "",
    etat: "Bonne",
  };

  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (open) {
      setForm(initialData || defaultForm);
    }
  }, [open, initialData]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleClose = () => {
    setForm(defaultForm);
    onClose();
  };

  const handleSubmit = () => onSubmit(form);

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {initialData ? "Modifier Équipement" : "Ajouter Équipement"}
      </DialogTitle>

      <DialogContent>
        <TextField
          name="type"
          label="Type"
          fullWidth
          margin="normal"
          value={form.type}
          onChange={handleChange}
        />

        <TextField
          name="localisation"
          label="Localisation"
          fullWidth
          margin="normal"
          value={form.localisation}
          onChange={handleChange}
        />

        <TextField
          select
          name="etat"
          label="État"
          fullWidth
          margin="normal"
          value={form.etat}
          onChange={handleChange}
        >
          {ETAT_EQUIPEMENT.map((e) => (
            <MenuItem key={e.value} value={e.value}>
              {e.label}
            </MenuItem>
          ))}
        </TextField>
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
