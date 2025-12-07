import { Card, CardHeader, CardContent, CircularProgress } from "@mui/material";
import { mesDemandesApi } from "../../../api/demande";
import { useEffect, useState } from "react";
import DemandeCard from "../../../components/citoyen/DemandeCard";
import useAuthStore from "../../../store/authStore";

export default function MesDemandes() {
  const [demandes, setDemandes] = useState([]);
  const [loading, setLoading] = useState(true);

  // On récupère l’ID du citoyen connecté
  const citoyenId = useAuthStore((state) => state.id);

  useEffect(() => {
    let isMounted = true;

    async function loadDemandes() {
      console.log("🔎 citoyenId =", citoyenId);

      // CAS 1 — ID non chargé → on affiche vide
      if (!citoyenId) {
        console.warn("⚠ Aucun citoyenId → demandes ignorées");
        if (isMounted) {
          setDemandes([]);
          setLoading(false);
        }
        return;
      }

      // CAS 2 — Charger demandes
      try {
        setLoading(true);
        const res = await mesDemandesApi();
        if (isMounted) {
          console.log("📥 demandes chargées:", res.data);
          setDemandes(res.data);
        }
      } catch (err) {
        console.error("❌ Erreur demandes:", err);
        if (isMounted) setDemandes([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    // Exécution async-safe → évite les warnings React
    Promise.resolve().then(loadDemandes);

    return () => {
      isMounted = false;
    };
  }, [citoyenId]);

  // Affichage pendant chargement
  if (loading) {
    return (
      <Card>
        <CardHeader title="Mes demandes" />
        <CardContent style={{ textAlign: "center" }}>
          <CircularProgress />
        </CardContent>
      </Card>
    );
  }

  // Affichage final
  return (
    <Card>
      <CardHeader title="Mes demandes" />
      <CardContent>
        {(!demandes || demandes.length === 0) ? (
          <div style={{ textAlign: "center", color: "#888" }}>
            Aucune demande pour le moment.
          </div>
        ) : (
          demandes.map((d) => (
            <DemandeCard key={d.id} demande={d} />
          ))
        )}
      </CardContent>
    </Card>
  );
}
