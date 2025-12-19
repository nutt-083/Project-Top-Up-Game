import axios from "axios";
import { useAuthStore } from "../store/useAuthStore";

const baseURL =  "http://localhost:8888/api";

const instance = axios.create({ baseURL });

instance.interceptors.request.use((config) => {
    // get token from localStorage or store
    const token = localStorage.getItem("token");
    if (token && config.headers) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

instance.interceptors.response.use(
    (res) => res,
    (err) => {
        // global error handling if needed
        return Promise.reject(err);
    }
);

export default instance;
