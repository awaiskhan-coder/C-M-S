import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getMaterials = () => API.get("/materials");

export const createMaterial = (data) => API.post("/materials", data);
export const deleteMaterial = (id) => API.delete(`/materials/${id}`);
export const updateMaterial = (id, data) => API.put(`/materials/${id}`, data);
