// src/components/admin/ServiceMunicipalList.jsx
import { useEffect, useState } from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Button,
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";

import {
  getAllServicesApi,
  createServiceApi,
  updateServiceApi,
  deleteServiceApi,
} from "../../api/serviceMunicipal";

import ServiceMunicipalFormModal from "./ServiceMunicipalFormModal";

export default function ServiceMunicipalList() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getAllServicesApi();
      setServices(res.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors du chargement des services ❌");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setSelected(null);
    setOpenModal(true);
  };

  const openEdit = (service) => {
    setSelected(service);
    setOpenModal(true);
  };

  const save = async (form) => {
    try {
      setSubmitting(true);
      if (selected && selected.id) {
        await updateServiceApi(selected.id, form);
        toast.success("Service modifié ✔");
      } else {
        await createServiceApi(form);
        toast.success("Service créé ✔");
      }
      setOpenModal(false);
      await load();
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la sauvegarde ❌");
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = (service) => {
    if (!window.confirm(`Supprimer le service "${service.nom}" ?`)) return;
    performDelete(service.id);
  };

  const performDelete = async (id) => {
    try {
      setDeletingId(id);
      await deleteServiceApi(id);
      toast.success("Service supprimé ✔");
      await load();
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la suppression ❌");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" py={4}>
        <CircularProgress />
        <Typography mt={2}>Chargement des services...</Typography>
      </Box>
    );
  }

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h6">Services municipaux</Typography>

        <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
          Ajouter un service
        </Button>
      </Box>

      {services.length === 0 ? (
        <Typography color="gray">Aucun service municipal trouvé.</Typography>
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nom</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {services.map((s) => (
              <TableRow key={s.id}>
                <TableCell>{s.nom}</TableCell>
                <TableCell style={{ maxWidth: 480, whiteSpace: "pre-wrap" }}>
                  {s.description || "-"}
                </TableCell>

                <TableCell align="center">
                  <IconButton color="primary" onClick={() => openEdit(s)}>
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    color="error"
                    onClick={() => confirmDelete(s)}
                    disabled={deletingId === s.id}
                  >
                    {deletingId === s.id ? (
                      <CircularProgress size={22} />
                    ) : (
                      <DeleteIcon />
                    )}
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      <ServiceMunicipalFormModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={save}
        initialData={selected}
        submitting={submitting}
      />
    </>
  );
}
