import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getLabor = () => API.get("/labor");

export const createLabor = (data) => API.post("/labor", data);

export const deleteLabor = (id) => API.delete(`/labor/${id}`);

export const updateLabor = (id, data) => API.put(`/labor/${id}`, data);
