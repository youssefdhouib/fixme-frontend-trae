import axiosInstance from "./axios";

//
// 🔵 PARTIE — CRUD citoyens 
//
export const getAllCitoyensApi = () =>
  axiosInstance.get("/api/citoyens");

export const getCitoyenByIdApi = (id) =>
  axiosInstance.get(`/api/citoyens/${id}`);

export const createCitoyenApi = (data) =>
  axiosInstance.post("/api/citoyens", data);

export const updateCitoyenApi = (id, data) =>
  axiosInstance.put(`/api/citoyens/${id}`, data);

export const deleteCitoyenApi = (id) =>
  axiosInstance.delete(`/api/citoyens/${id}`);



// 🔵 PARTIE — NOTIFICATIONS
//
export const mesNotificationsApi = (citoyenId) =>
  axiosInstance.get(`/api/notifications/citoyen/${citoyenId}`);
// Marquer une notification comme lue
export const marquerNotificationLueApi = (notifId) =>
  axiosInstance.patch(`/api/notifications/${notifId}/lu`);

// Marquer TOUTES les notifications d’un citoyen comme lues
export const marquerToutLuApi = (citoyenId) =>
  axiosInstance.patch(`/api/notifications/citoyen/${citoyenId}/lu`);

