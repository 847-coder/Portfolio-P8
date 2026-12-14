const API_URL = import.meta.env.VITE_API_URL;
const AUTH_URL = API_URL.replace(/\/projects\/?$/, "/auth");

export async function loginAdmin(email, password) {
    const response = await fetch(`${AUTH_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Connexion impossible");
    }

    sessionStorage.setItem("adminToken", data.token);

    return data;
}

export function getToken() {
    return sessionStorage.getItem("adminToken");
}

export function logoutAdmin() {
    sessionStorage.removeItem("adminToken");
}

export function isAuthenticated() {
    const token = getToken();

    if (!token) return false;

    try {
        const base64 = token.split(".")[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const payload = JSON.parse(atob(base64));

        if (!payload.exp || payload.exp * 1000 <= Date.now()) {
            logoutAdmin();
            return false;
        }

        return true;
    } catch {
        logoutAdmin();
        return false;
    }
}