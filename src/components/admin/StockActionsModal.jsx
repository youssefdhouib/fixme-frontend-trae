// src/components/admin/StockActionsModal.jsx
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, MenuItem
} from "@mui/material";
import { useState, useEffect } from "react";

const ACTIONS = [
  { value: "ajouter", label: "Ajouter" },
  { value: "retirer", label: "Retirer" },
  { value: "panne", label: "Mettre en panne" },
  { value: "reparer", label: "Réparer" }
];

export default function StockActionsModal({ open, onClose, onSubmit, stock }) {
  const [action, setAction] = useState("ajouter");
  const [quantite, setQuantite] = useState(0);

  useEffect(() => {
    if (open) {
      setAction("ajouter");
      setQuantite(0);
    }
  }, [open]);

  const handleSubmit = () => {
    if (!stock || !stock.id) return;
    onSubmit(action, quantite);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Action sur stock</DialogTitle>
      <DialogContent>
        <TextField
          select
          label="Action"
          fullWidth
          margin="normal"
          value={action}
          onChange={(e) => setAction(e.target.value)}
        >
          {ACTIONS.map((a) => <MenuItem key={a.value} value={a.value}>{a.label}</MenuItem>)}
        </TextField>

        <TextField
          name="quantite"
          label="Quantité"
          type="number"
          fullWidth
          margin="normal"
          value={quantite}
          onChange={(e) => setQuantite(Number(e.target.value))}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button variant="contained" onClick={handleSubmit}>Exécuter</Button>
      </DialogActions>
    </Dialog>
  );
}
