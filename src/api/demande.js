// src/api/demande.js
import axiosInstance from "./axios";
import useAuthStore from "../store/authStore";

// Helper pour récupérer ID du profil citoyen connecté
function getCitoyenId() {
  return useAuthStore.getState().id || null;
}


// ------------------------------------------------------------
// 🔵 Soumettre une demande (CITOYEN) — multipart/form-data
// ------------------------------------------------------------
export const soumettreDemandeApi = ({ titre, description, localisation, photo }) => {
  const citoyenId = getCitoyenId();
  if (!citoyenId) throw new Error("Citoyen ID introuvable — l'utilisateur n'est pas citoyen");

  const form = new FormData();
  form.append("titre", titre);
  form.append("description", description);
  form.append("localisation", localisation || "");

  if (photo) form.append("photo", photo);

  return axiosInstance.post(`/api/demandes/citoyen/${citoyenId}`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// ------------------------------------------------------------
// 🔵 Mes demandes (CITOYEN)
// ------------------------------------------------------------
export const mesDemandesApi = () => {
  const citoyenId = useAuthStore.getState().id;

  console.log("📡 API → citoyenId utilisé:", citoyenId);

  if (!citoyenId) {
    throw new Error("ID citoyen manquant");
  }

  return axiosInstance.get(`/api/demandes/citoyen/${citoyenId}`);
};



// ------------------------------------------------------------
// 🔵 Récupérer une demande
// ------------------------------------------------------------
export const getDemandeByIdApi = (id) =>
  axiosInstance.get(`/api/demandes/${id}`);

// ------------------------------------------------------------
// 🔵 AGENT MUNICIPAL — demandes en attente
// ------------------------------------------------------------
export const getDemandesEnAttenteApi = () =>
  axiosInstance.get("/api/demandes/en-attente");

// ------------------------------------------------------------
// 🔵 AGENT MUNICIPAL — valider
// ------------------------------------------------------------
export const validerDemandeApi = (id) =>
  axiosInstance.post(`/api/demandes/${id}/valider`);

// ------------------------------------------------------------
// 🔵 AGENT MUNICIPAL — rejeter
// ------------------------------------------------------------
export const rejeterDemandeApi = (id, motif) =>
  axiosInstance.post(`/api/demandes/${id}/rejeter`, { motif });

// ------------------------------------------------------------
// 🔵 IA — tester priorité sur une demande
// ------------------------------------------------------------
export const testPrioriteApi = (demandeId) =>
  axiosInstance.get(`/api/demandes/${demandeId}/test-priorite`);

// 🔵 IA — récupérer priorité suggérée
export const getPrioriteSuggestionApi = (demandeId) =>
  axiosInstance.get(`/api/demandes/${demandeId}/priorite-suggestion`);

// 🔵 IA — tester priorité sur texte libre
export const testerIAApi = (data) =>
  axiosInstance.post(`/api/demandes/test-ia`, data);
