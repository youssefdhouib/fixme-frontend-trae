import { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Button
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";

import {
  getAllEquipementsApi,
  createEquipementApi,
  updateEquipementApi,
  deleteEquipementApi,
  updateEtatEquipementApi
} from "../../api/equipements";

import EquipementFormModal from "./EquipementFormModal";

export default function EquipementList() {
  const [equipements, setEquipements] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    try {
      const res = await getAllEquipementsApi();
      setEquipements(res.data);
    } catch {
      toast.error("Erreur chargement ❌");
    }
  };

  useEffect(() => { load(); }, []);

  const openEdit = (eq) => {
    setSelected(eq);
    setOpenModal(true);
  };

  const openCreate = () => {
    setSelected(null);
    setOpenModal(true);
  };

  const remove = async (id) => {
    if (!window.confirm("Supprimer cet équipement ?")) return;
    try {
      await deleteEquipementApi(id);
      toast.success("Supprimé ✔");
      load();
    } catch {
      toast.error("Erreur suppression ❌");
    }
  };

  const save = async (form) => {
    try {
      if (selected) {
        await updateEquipementApi(selected.id, form);
        toast.success("Modifié ✔");
      } else {
        await createEquipementApi(form);
        toast.success("Ajouté ✔");
      }
      setOpenModal(false);
      load();
    } catch {
      toast.error("Erreur sauvegarde ❌");
    }
  };

  const changeEtat = async (id, etat) => {
    try {
      await updateEtatEquipementApi(id, etat);
      toast.success("État mis à jour ✔");
      load();
    } catch {
      toast.error("Erreur mise à jour état ❌");
    }
  };

  return (
    <>
      <Button variant="contained" sx={{ mb: 2 }} onClick={openCreate}>
        + Ajouter équipement
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Type</TableCell>
            <TableCell>Localisation</TableCell>
            <TableCell>État</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {equipements.map((eq) => (
            <TableRow key={eq.id}>
              <TableCell>{eq.type}</TableCell>
              <TableCell>{eq.localisation}</TableCell>
              <TableCell>{eq.etat}</TableCell>
              <TableCell align="center">
                <Button size="small" onClick={() => changeEtat(eq.id, "Bonne")}>Bonne</Button>
                <Button size="small" onClick={() => changeEtat(eq.id, "Panne")}>Panne</Button>
                <Button size="small" onClick={() => changeEtat(eq.id, "En_Reparation")}>En Réparation</Button>

                <IconButton color="primary" onClick={() => openEdit(eq)}><EditIcon /></IconButton>
                <IconButton color="error" onClick={() => remove(eq.id)}><DeleteIcon /></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <EquipementFormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={save}
        initialData={selected}
      />
    </>
  );
}
