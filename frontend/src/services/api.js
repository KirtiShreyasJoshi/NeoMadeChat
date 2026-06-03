import axios from "axios";

const API = axios.create({
  baseURL: "http://54.147.195.236:8000"
});

export default API;