import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const getRequests = () => API.get("/requests");
export const createRequest = (data: any) => API.post("/requests", data);
export const deleteRequest = (id: number) => API.delete(`/requests/${id}`);