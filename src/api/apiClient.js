import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:8081",
  timeout: 30000,
  withCredentials: true,
});
