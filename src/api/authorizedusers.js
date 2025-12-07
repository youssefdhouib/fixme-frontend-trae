import api from "./axios";

// Ajouter un user autorisé (TECHNICIEN / AGENT_MUNICIPAL)
export const addAuthorizedUserApi = async (email, role) => {
  return api.post("/admin/authorized", null, {
    params: { email, role }
  });
};

// Récupérer tous les users autorisés
export const getAuthorizedUsersApi = async () => {
  return api.get("/admin/authorized");
};

// Supprimer un user autorisé
export const deleteAuthorizedUserApi = async (email) => {
  return api.delete(`/admin/authorized/${email}`);
};
