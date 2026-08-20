import axios from "axios";

const API = axios.create({
  baseURL: "https://unwind-3y3v.onrender.com/api",
  withCredentials: true, // sabhi requests mein automatically cookie jayegi
});

export default API;