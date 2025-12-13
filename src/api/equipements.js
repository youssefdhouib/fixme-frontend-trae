import axiosInstance from "./axios";

//
// 🔵 PARTIE — CRUD équipements
//
export const getAllEquipementsApi = () =>
  axiosInstance.get("/api/equipements");

export const getEquipementByIdApi = (id) =>
  axiosInstance.get(`/api/equipements/${id}`);

export const createEquipementApi = (data) =>
  axiosInstance.post("/api/equipements", data);

export const updateEquipementApi = (id, data) =>
  axiosInstance.put(`/api/equipements/${id}`, data);

export const deleteEquipementApi = (id) =>
  axiosInstance.delete(`/api/equipements/${id}`);

export const updateEtatEquipementApi = (id, etat) =>
  axiosInstance.put(`/api/equipements/${id}/etat?etat=${etat}`);
