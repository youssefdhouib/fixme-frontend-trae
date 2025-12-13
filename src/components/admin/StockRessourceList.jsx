// src/components/admin/StockRessourceList.jsx
import { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Button, CircularProgress, Box, Typography
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";

import {
  getAllStockApi,
  createStockApi,
  updateStockApi,
  deleteStockApi,
  ajouterStockApi,
  retirerStockApi,
  panneStockApi,
  reparerStockApi
} from "../../api/stock";

import StockRessourceFormModal from "./StockRessourceFormModal";
import StockActionsModal from "./StockActionsModal";

export default function StockRessourceList() {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);
  const [openAction, setOpenAction] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getAllStockApi();
      setStocks(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Erreur chargement stocks ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setSelected(null); setOpenForm(true); };
  const openEdit = (s) => { setSelected(s); setOpenForm(true); };
  const openActionModal = (s) => { setSelected(s); setOpenAction(true); };

  const save = async (form) => {
    try {
      if (selected) {
        await updateStockApi(selected.id, form);
        toast.success("Stock modifié ✔");
      } else {
        await createStockApi(form);
        toast.success("Stock ajouté ✔");
      }
      setOpenForm(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error("Erreur sauvegarde ❌");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Supprimer ce stock ?")) return;
    try {
      await deleteStockApi(id);
      toast.success("Supprimé ✔");
      load();
    } catch (err) {
      console.error(err);
      toast.error("Erreur suppression ❌");
    }
  };

  const handleAction = async (action, quantite) => {
    if (!selected || !selected.id) return;
    try {
      if (action === "ajouter") await ajouterStockApi(selected.id, quantite);
      else if (action === "retirer") await retirerStockApi(selected.id, quantite);
      else if (action === "panne") await panneStockApi(selected.id, quantite);
      else if (action === "reparer") await reparerStockApi(selected.id, quantite);

      toast.success("Action exécutée ✔");
      setOpenAction(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error("Erreur action ❌");
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" py={5}>
        <CircularProgress />
        <Typography mt={2}>Chargement des stocks...</Typography>
      </Box>
    );
  }

  return (
    <>
      <Button variant="contained" sx={{ mb: 2 }} onClick={openCreate}>+ Ajouter stock</Button>

      {stocks.length === 0 ? (
        <Typography>Aucun stock trouvé.</Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Type</TableCell>
              <TableCell>Quantité totale</TableCell>
              <TableCell>Quantité en panne</TableCell>
              <TableCell>Quantité disponible</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stocks.map((s) => (
              <TableRow key={s.id}>
                <TableCell>{s.type?.nom || s.type?.id || "-"}</TableCell>
                <TableCell>{s.quantiteTotale}</TableCell>
                <TableCell>{s.quantiteEnPanne}</TableCell>
                <TableCell>{s.quantiteDisponible}</TableCell>
                <TableCell align="center">
                  <Button size="small" onClick={() => openActionModal(s)} sx={{ mr: 1 }}>Actions</Button>
                  <IconButton color="primary" onClick={() => openEdit(s)}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => remove(s.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <StockRessourceFormModal
        open={openForm}
        onClose={() => setOpenForm(false)}
        onSubmit={save}
        initialData={selected}
      />

      <StockActionsModal
        open={openAction}
        onClose={() => setOpenAction(false)}
        stock={selected}
        onSubmit={handleAction}
      />
    </>
  );
}
