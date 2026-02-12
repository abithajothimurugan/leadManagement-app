import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/leads",
});

export const createLead = (data) => API.post("/", data);
export const getLeads = () => API.get("/");
export const getSingleLead = (id) => API.get(`/${id}`);
