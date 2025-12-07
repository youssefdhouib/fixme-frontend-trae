import { useState } from "react";
import { addAuthorizedUserApi } from "../../api/authorizedusers";
import {
  Box,
  Button,
  TextField,
  MenuItem,
  Typography,
  Alert
} from "@mui/material";
import { toast } from "react-toastify";

export default function AuthorizedUserForm() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("TECHNICIEN");
  const [error, setError] = useState(null);

  const handleAdd = async () => {
    // Validation simple
    if (!email.trim()) {
      setError("L'email est requis.");
      return;
    }

    try {
      setError(null);
      await addAuthorizedUserApi(email, role);
      toast.success("Utilisateur autorisé ajouté ✔");

      // Reset
      setEmail("");
      setRole("TECHNICIEN");
    } catch (err) {
      console.error(err);
      setError("Impossible d'ajouter l'utilisateur.");
      toast.error("Erreur ❌");
    }
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Ajouter un utilisateur autorisé
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <TextField
        fullWidth
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        sx={{ my: 1 }}
      />

      <TextField
        select
        label="Rôle"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        fullWidth
        sx={{ my: 1 }}
      >
        <MenuItem value="TECHNICIEN">Technicien</MenuItem>
      </TextField>

      <Button
        variant="contained"
        onClick={handleAdd}
        disabled={!email.trim()}
        sx={{ mt: 1 }}
      >
        Ajouter
      </Button>
    </Box>
  );
}
