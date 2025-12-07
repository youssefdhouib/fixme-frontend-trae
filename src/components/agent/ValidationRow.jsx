import { useEffect, useState } from "react";
import { getDemandesEnAttenteApi, validerDemandeApi, rejeterDemandeApi } from "../../api/demande";
import {
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Box,
} from "@mui/material";
import { toast } from "react-toastify";

export default function ValidationRow() {
  const [demandes, setDemandes] = useState([]);
  const [motifs, setMotifs] = useState({});

  const loadData = async () => {
    try {
      const res = await getDemandesEnAttenteApi();
      setDemandes(res?.data || []);
} catch (error) {
  console.error(error);
 toast.error("Erreur lors du chargement ❌");
}
  };

useEffect(() => {
  let isMounted = true;

  const fetchData = async () => {
    try {
      const res = await getDemandesEnAttenteApi();
      if (isMounted) setDemandes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  fetchData();

  return () => {
    isMounted = false; // évite les updates après unmount
  };
}, []);


  const valider = async (id) => {
    try {
      await validerDemandeApi(id);
      toast.success("Demande validée ✔");
      loadData();
    } catch (error) {
  console.error(error);
  toast.error("Erreur validation ❌");
}
  };

  const rejeter = async (id) => {
    try {
      const motif = motifs[id] || "";
      await rejeterDemandeApi(id, motif);
      toast.error("Demande rejetée ❌");
      loadData();
    } catch (error) {
    console.error(error);
    toast.error("Erreur rejet ❌");
    }
  };

  return demandes.length === 0 ? (
    <Typography>Aucune demande en attente.</Typography>
  ) : (
    demandes.map((d) => (
      <Card key={d.id} sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6">{d.titre}</Typography>
          <Typography sx={{ mb: 1 }}>{d.description}</Typography>

          <TextField
            label="Motif du rejet"
            fullWidth
            value={motifs[d.id] || ""}
            onChange={(e) =>
              setMotifs((prev) => ({ ...prev, [d.id]: e.target.value }))
            }
            sx={{ mt: 1 }}
          />

          <Box mt={2} display="flex" gap={2}>
            <Button
              variant="contained"
              color="success"
              onClick={() => valider(d.id)}
            >
              Valider
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={() => rejeter(d.id)}
              disabled={!motifs[d.id] || motifs[d.id].trim().length < 3}
            >
              Rejeter
            </Button>
          </Box>
        </CardContent>
      </Card>
    ))
  );
}
