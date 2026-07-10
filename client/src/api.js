import axios from "axios";

const api = axios.create({
  baseURL: "https://mern-task-1-adsi.onrender.com/api",
});

export default api;