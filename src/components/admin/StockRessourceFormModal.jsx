// src/components/admin/StockRessourceFormModal.jsx
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, MenuItem
} from "@mui/material";
import { useState, useEffect } from "react";
import { getAllTypesRessourcesApi } from "../../api/typesRessources";

export default function StockRessourceFormModal({ open, onClose, onSubmit, initialData }) {
  const defaultForm = {
    type: "", // will hold type id
    quantiteTotale: 0,
    quantiteEnPanne: 0,
    quantiteDisponible: 0
  };

  const [form, setForm] = useState(defaultForm);
  const [types, setTypes] = useState([]);

  useEffect(() => {
    if (open) {
      setForm(initialData ? {
        ...initialData,
        type: initialData.type?.id || initialData.type || ""
      } : defaultForm);
      loadTypes();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialData]);

  const loadTypes = async () => {
    try {
      const res = await getAllTypesRessourcesApi();
      setTypes(res.data || []);
    } catch (err) {
      console.error("Erreur types:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: name.includes("quantite") ? Number(value) : value }));
  };

  const handleClose = () => { setForm(defaultForm); onClose(); };
  const handleSubmit = () => {
    // Prepare payload — backend expects type as DBRef.
    // We send { ...form, type: { id: "<typeId>" } } to be safe.
    const payload = {
      ...form,
      type: { id: form.type }
    };
    onSubmit(payload);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{initialData ? "Modifier Stock" : "Ajouter Stock"}</DialogTitle>

      <DialogContent>
        <TextField
          select
          name="type"
          label="Type ressource"
          fullWidth
          margin="normal"
          value={form.type}
          onChange={handleChange}
        >
          <MenuItem value="">-- Sélectionner --</MenuItem>
          {types.map((t) => (
            <MenuItem key={t.id} value={t.id}>{t.nom}</MenuItem>
          ))}
        </TextField>

        <TextField
          name="quantiteTotale"
          label="Quantité totale"
          type="number"
          fullWidth
          margin="normal"
          value={form.quantiteTotale}
          onChange={handleChange}
        />

        <TextField
          name="quantiteEnPanne"
          label="Quantité en panne"
          type="number"
          fullWidth
          margin="normal"
          value={form.quantiteEnPanne}
          onChange={handleChange}
        />

        <TextField
          name="quantiteDisponible"
          label="Quantité disponible"
          type="number"
          fullWidth
          margin="normal"
          value={form.quantiteDisponible}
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
