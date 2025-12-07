import { Card, CardHeader, CardContent, TextField, Button, Box } from "@mui/material";
import { useForm } from "react-hook-form";
import { soumettreDemandeApi } from "../../../api/demande";
import { toast } from "react-toastify";

export default function SoumettreDemande() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    try {
      const payload = {
        titre: data.titre,
        description: data.description,
        localisation: data.localisation,
        photo: data.photo?.[0],
      };
      await soumettreDemandeApi(payload);
      toast.success("Demande soumise ✔");
      reset();
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la soumission ❌");
    }
  };

  return (
    <Card>
      <CardHeader title="Soumettre une demande" />
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Titre"
            fullWidth
            margin="normal"
            {...register("titre", { required: true })}
          />

          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            margin="normal"
            {...register("description", { required: true })}
          />

          <TextField
            label="Localisation"
            fullWidth
            margin="normal"
            {...register("localisation")}
          />

          <Box mt={2}>
            <input
              type="file"
              accept="image/*"
              {...register("photo")}
            />
          </Box>

          <Box textAlign="right" mt={2}>
            <Button variant="contained" type="submit">
              Envoyer
            </Button>
          </Box>
        </form>
      </CardContent>
    </Card>
  );
}
