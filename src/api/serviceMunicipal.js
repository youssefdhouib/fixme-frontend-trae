// src/api/serviceMunicipal.js
import axiosInstance from "./axios";

const BASE = "/api/services-municipaux";

export const getAllServicesApi = () => axiosInstance.get(BASE);

export const getServiceByIdApi = (id) => axiosInstance.get(`${BASE}/${id}`);

export const createServiceApi = (payload) => axiosInstance.post(BASE, payload);

export const updateServiceApi = (id, payload) => axiosInstance.put(`${BASE}/${id}`, payload);

export const deleteServiceApi = (id) => axiosInstance.delete(`${BASE}/${id}`);
