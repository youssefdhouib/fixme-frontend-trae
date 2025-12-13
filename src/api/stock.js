// src/api/stock.js
import axiosInstance from "./axios";

export const getAllStockApi = () => axiosInstance.get("/api/stock");
export const getStockByIdApi = (id) => axiosInstance.get(`/api/stock/${id}`);
export const createStockApi = (data) => axiosInstance.post("/api/stock", data);
export const updateStockApi = (id, data) => axiosInstance.put(`/api/stock/${id}`, data);
export const deleteStockApi = (id) => axiosInstance.delete(`/api/stock/${id}`);

// stock actions
export const ajouterStockApi = (id, quantite) =>
  axiosInstance.put(`/api/stock/${id}/ajouter`, null, { params: { quantite } });

export const retirerStockApi = (id, quantite) =>
  axiosInstance.put(`/api/stock/${id}/retirer`, null, { params: { quantite } });

export const panneStockApi = (id, quantite) =>
  axiosInstance.put(`/api/stock/${id}/panne`, null, { params: { quantite } });

export const reparerStockApi = (id, quantite) =>
  axiosInstance.put(`/api/stock/${id}/reparer`, null, { params: { quantite } });
