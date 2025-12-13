import axiosInstance from "./axios";

//
// 🔵 PARTIE — CRUD techniciens
//
export const getAllTechniciensApi = () =>
  axiosInstance.get("/api/techniciens");

export const getTechnicienByIdApi = (id) =>
  axiosInstance.get(`/api/techniciens/${id}`);

export const createTechnicienApi = (data) =>
  axiosInstance.post("/api/techniciens", data);

export const updateTechnicienApi = (id, data) =>
  axiosInstance.put(`/api/techniciens/${id}`, data);

export const deleteTechnicienApi = (id) =>
  axiosInstance.delete(`/api/techniciens/${id}`);

//
// 🔵 INTERVENTIONS
//
export const getInterventionsByTechnicienApi = (technicienId) =>
  axiosInstance.get(`/api/interventions/technicien/${technicienId}`);

export const getInterventionByIdApi = (id) =>
  axiosInstance.get(`/api/interventions/${id}`);

export const marquerInterventionTermineeApi = (id) =>
  axiosInstance.patch(`/api/interventions/${id}/TermineTech`);

//
// 🔵 RÉCLAMATIONS
//
export const getReclamationsByTechnicienApi = (technicienId) =>
  axiosInstance.get(`/api/reclamations/technicien/${technicienId}`);

export const createReclamationApi = (technicienId, formData) =>
  axiosInstance.post(`/api/reclamations/technicien/${technicienId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

//
// 🔵 NOTIFICATIONS
//
export const getNotificationsByTechnicienApi = (technicienId) =>
  axiosInstance.get(`/api/techniciens/notifications/${technicienId}`);

export const marquerNotificationLueApi = (notificationId) =>
  axiosInstance.patch(`/api/techniciens/notifications/${notificationId}/lu`);

export const marquerToutLuTechnicienApi = (technicienId) =>
  axiosInstance.patch(`/api/techniciens/notifications/technicien/${technicienId}/lu`);