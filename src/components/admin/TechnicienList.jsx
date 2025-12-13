import { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Button, CircularProgress, Typography, Box
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";

import { 
  getAllTechniciensApi, 
  createTechnicienApi, 
  updateTechnicienApi, 
  deleteTechnicienApi 
} from "../../api/techniciens";

import TechnicienFormModal from "./TechnicienFormModal";

export default function TechnicienList() {
  const [techniciens, setTechniciens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getAllTechniciensApi();
      setTechniciens(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Erreur chargement ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Supprimer ce technicien ?")) return;
    try {
      await deleteTechnicienApi(id);
      toast.success("Supprimé ✔");
      load();
    } catch {
      toast.error("Erreur suppression ❌");
    }
  };

  const openEdit = (tech) => {
    setSelected(tech);
    setOpenModal(true);
  };

  const openCreate = () => {
    setSelected(null);
    setOpenModal(true);
  };

  const save = async (form) => {
    try {
      if (selected) {
        await updateTechnicienApi(selected.id, form);
        toast.success("Modifié ✔");
      } else {
        await createTechnicienApi(form);
        toast.success("Ajouté ✔");
      }
      setOpenModal(false);
      load();
    } catch (err) {
      console.error(err);
      toast.error("Erreur sauvegarde ❌");
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" py={5}>
        <CircularProgress />
        <Typography mt={2}>Chargement des techniciens...</Typography>
      </Box>
    );
  }

  if (techniciens.length === 0) {
    return (
      <Box textAlign="center" py={5}>
        <Typography>Aucun technicien trouvé.</Typography>
        <Button variant="contained" onClick={openCreate} sx={{ mt: 2 }}>
          + Ajouter technicien
        </Button>
      </Box>
    );
  }

  return (
    <>
      <Button variant="contained" sx={{ mb: 2 }} onClick={openCreate}>
        + Ajouter technicien
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Nom</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Adresse</TableCell>
            <TableCell>Téléphone</TableCell>
            <TableCell>Compétences</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {techniciens.map((t) => (
            <TableRow key={t.id}>
              <TableCell>{t.nom} {t.prenom}</TableCell>
              <TableCell>{t.email}</TableCell>
              <TableCell>{t.adresse}</TableCell>
              <TableCell>{t.telephone}</TableCell>
              <TableCell>{t.competences?.join(", ")}</TableCell>
              <TableCell align="center">
                <IconButton color="primary" onClick={() => openEdit(t)}><EditIcon /></IconButton>
                <IconButton color="error" onClick={() => remove(t.id)}><DeleteIcon /></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <TechnicienFormModal 
        open={openModal} 
        onClose={() => setOpenModal(false)} 
        onSubmit={save} 
        initialData={selected} 
      />
    </>
  );
}
