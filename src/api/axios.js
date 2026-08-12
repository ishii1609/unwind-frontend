import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true, // sabhi requests mein automatically cookie jayegi
});

export default API;