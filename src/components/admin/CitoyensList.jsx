import { useEffect, useState } from "react";
import {
  Table, TableHead, TableRow, TableCell,
  TableBody, IconButton, Button
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";

import {
  getAllCitoyensApi,
  createCitoyenApi,
  updateCitoyenApi,
  deleteCitoyenApi
} from "../../api/citoyen"; 

import CitoyenFormModal from "./CitoyenFormModal";

export default function CitoyensList() {
  const [citoyens, setCitoyens] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    try {
      const res = await getAllCitoyensApi();
      setCitoyens(res.data);
    } catch {
      toast.error("Erreur chargement ❌");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await load();
    };
    fetchData();
  }, []);

  const remove = async (id) => {
    try {
      await deleteCitoyenApi(id);
      toast.success("Supprimé ✔");
      load();
    } catch {
      toast.error("Erreur suppression ❌");
    }
  };

  const openEdit = (c) => {
    setSelected(c);
    setOpenModal(true);
  };

/*   const openCreate = () => {
    setSelected(null);
    setOpenModal(true);
  }; */

  const save = async (form) => {
    try {
      if (selected) {
        await updateCitoyenApi(selected.id, form);
        toast.success("Modifié ✔");
      } else {
        await createCitoyenApi(form);
        toast.success("Ajouté ✔");
      }
      setOpenModal(false);
      load();
    } catch {
      toast.error("Erreur sauvegarde ❌");
    }
  };

  return (
    <>
{/*       <Button variant="contained" sx={{ mb: 2 }} onClick={openCreate}>
        + Ajouter citoyen
      </Button> */}

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Nom</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Adresse</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {citoyens.map((c) => (
            <TableRow key={c.id}>
              <TableCell>{c.nom + " " + c.prenom}</TableCell>
              <TableCell>{c.email}</TableCell>
              <TableCell>{c.adresse}</TableCell>

              <TableCell>
                <IconButton onClick={() => openEdit(c)} color="primary">
                  <EditIcon />
                </IconButton>

                <IconButton onClick={() => remove(c.id)} color="error">
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <CitoyenFormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={save}
        initialData={selected}
      />
    </>
  );
}
