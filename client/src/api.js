import axios from "axios";

const api = axios.create({
  baseURL: "https://YOUR-RENDER-BACKEND.onrender.com/api",
});

export default api;