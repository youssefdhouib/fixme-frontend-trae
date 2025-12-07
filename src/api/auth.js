import axiosInstance from "./axios";

export const signupApi = (data) =>
  axiosInstance.post("/auth/signup", data);

export const loginApi = (data) =>
  axiosInstance.post("/auth/login", data);

export const resetPasswordApi = (data) =>
  axiosInstance.post("/auth/reset", data);

export const verifyOtpApi = (data) =>
  axiosInstance.post("/auth/verify", data);

export const meApi = () =>
  axiosInstance.get("/auth/me");
