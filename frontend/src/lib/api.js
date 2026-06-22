import axios from "axios";

export const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API });

export function setAdminToken(token) {
    if (token) {
        localStorage.setItem("ks_admin_token", token);
    } else {
        localStorage.removeItem("ks_admin_token");
    }
}

export function getAdminToken() {
    return localStorage.getItem("ks_admin_token");
}

api.interceptors.request.use((config) => {
    const token = getAdminToken();
    if (token && config.url?.includes("/leads")) {
        config.headers["X-Admin-Token"] = token;
    }
    if (token && config.url?.includes("/admin/")) {
        config.headers["X-Admin-Token"] = token;
    }
    return config;
});
