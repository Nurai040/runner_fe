import axios from "axios";

const api = axios.create({
  baseURL: "https://runnerbe-production.up.railway.app",
});

export default api;
