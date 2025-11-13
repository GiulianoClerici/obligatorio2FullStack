import axios from "axios";

const api = axios.create({
  baseURL: "https://obligatorio-full-stack-opal.vercel.app",
});

api.interceptors.request.use((config) => {
  config.headers["Content-Type"] = "application/json";
  
  if(config.skipAuth) {
    return config;
  }

  config.headers["Authorization"] = `Bearer ${localStorage.getItem("token")}`;
  return config;
});

export default api;