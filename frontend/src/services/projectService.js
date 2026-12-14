import { getToken, logoutAdmin } from "./authService";

const API_URL = import.meta.env.VITE_API_URL;

async function request(url, options = {}) {
    const response = await fetch(url, options);

    if (response.status === 401) {
        logoutAdmin();
        throw new Error("Session expirée. Veuillez vous reconnecter.");
    }

    if (!response.ok) {
        const data = await response.json().catch(() => ({}));

        throw new Error(data.message || "Une erreur est survenue");
    }

    return response.json();
}

function getAuthHeaders() {
    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
    };
}

export async function getProjects() {
    return request(API_URL);
}

export async function getProjectById(id) {
    return request(`${API_URL}/${id}`);
}

export async function createProject(project) {
    return request(API_URL, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(project),
    });
}

export async function updateProject(id, project) {
    return request(`${API_URL}/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(project),
    });
}

export async function deleteProject(id) {
    return request(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
    });
}