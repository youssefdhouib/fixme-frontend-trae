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
