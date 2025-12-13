// src/components/admin/TypeRessourceList.jsx
import { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Button, CircularProgress, Box, Typography
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";

import {
  getAllTypesRessourcesApi,
  createTypeRessourceApi,
  updateTypeRessourceApi,
  deleteTypeRessourceApi
} from "../../api/typesRessources";

import TypeRessourceFormModal from "./TypeRessourceFormModal";

export default function TypeRessourceList() {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getAllTypesRessourcesApi();
      setTypes(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Erreur chargement types ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setSelected(null); setOpenModal(true); };
  const openEdit = (t) => { setSelected(t); setOpenModal(true); };

  const save = async (form) => {
    try {
      if (selected) {
        await updateTypeRessourceApi(selected.id, form);
        toast.success("Type modifié ✔");
      } else {
        await createTypeRessourceApi(form);
        toast.success("Type ajouté ✔");
      }
      setOpenModal(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error("Erreur sauvegarde ❌");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Supprimer ce type ?")) return;
    try {
      await deleteTypeRessourceApi(id);
      toast.success("Supprimé ✔");
      load();
    } catch (err) {
      console.error(err);
      toast.error("Erreur suppression ❌");
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" py={5}>
        <CircularProgress />
        <Typography mt={2}>Chargement des types...</Typography>
      </Box>
    );
  }

  return (
    <>
      <Button variant="contained" sx={{ mb: 2 }} onClick={openCreate}>+ Ajouter type</Button>

      {types.length === 0 ? (
        <Typography>Aucun type trouvé.</Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nom</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {types.map((t) => (
              <TableRow key={t.id}>
                <TableCell>{t.nom}</TableCell>
                <TableCell align="center">
                  <IconButton color="primary" onClick={() => openEdit(t)}><EditIcon /></IconButton>
                  <IconButton color="error" onClick={() => remove(t.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <TypeRessourceFormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={save}
        initialData={selected}
      />
    </>
  );
}