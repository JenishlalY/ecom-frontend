import axios from "axios";
import API_BASE_URL from "../apiConfig"; // adjust the path if needed


const API = axios.create({
  baseURL: `${API_BASE_URL}/api`,
});
delete API.defaults.headers.common["Authorization"];
export default API;
