import { useEffect, useState } from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  CircularProgress,
  Box,
  Typography
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-toastify";

import {
  getAuthorizedUsersApi,
  deleteAuthorizedUserApi
} from "../../api/authorizedusers";

export default function UserRoleTable() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null); // email en suppression

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getAuthorizedUsersApi();
      setUsers(res.data);
    } catch (err) {
      toast.error("Erreur lors du chargement ❌");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (email) => {
    if (!window.confirm("Supprimer cet utilisateur autorisé ?")) return;

    try {
      setDeleting(email);
      await deleteAuthorizedUserApi(email);
      toast.success("Supprimé ✔");
      loadData();
    } catch (err) {
      toast.error("Erreur lors de la suppression ❌");
      console.error(err);
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" py={3}>
        <CircularProgress />
        <Typography mt={2}>Chargement...</Typography>
      </Box>
    );
  }

  if (users.length === 0) {
    return (
      <Typography mt={3} textAlign="center" color="gray">
        Aucun utilisateur autorisé trouvé.
      </Typography>
    );
  }

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Email</TableCell>
          <TableCell>Rôle</TableCell>
          <TableCell align="center">Action</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {users.map((u) => (
          <TableRow key={u.email}>
            <TableCell>{u.email}</TableCell>
            <TableCell>{u.role}</TableCell>

            <TableCell align="center">
              <IconButton
                color="error"
                onClick={() => handleDelete(u.email)}
                disabled={deleting === u.email}
              >
                {u.role !== "ADMIN" && u.role !== "AGENT_MUNICIPAL" && (
                  deleting === u.email ? (
                    <CircularProgress size={22} />
                  ) : (
                    <DeleteIcon
                      onClick={() => handleDelete(u.email)}
                      style={{ cursor: "pointer", color: "red" }}
                    />
                  )
                )}

              </IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
