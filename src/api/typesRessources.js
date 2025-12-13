// src/api/typesRessources.js
import axiosInstance from "./axios";

export const getAllTypesRessourcesApi = () =>
  axiosInstance.get("/api/types-ressources");

export const getTypeRessourceByIdApi = (id) =>
  axiosInstance.get(`/api/types-ressources/${id}`);

export const createTypeRessourceApi = (data) =>
  axiosInstance.post("/api/types-ressources", data);

export const updateTypeRessourceApi = (id, data) =>
  axiosInstance.put(`/api/types-ressources/${id}`, data);

export const deleteTypeRessourceApi = (id) =>
  axiosInstance.delete(`/api/types-ressources/${id}`);
