import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import AdminHeader from "../../components/admin/AdminHeader";
import ProjectTable from "../../components/admin/ProjectTable";
import ProjectForm from "../../components/admin/ProjectForm";

import {
    getProjects,
    createProject,
    updateProject,
    deleteProject,
} from "../../services/projectService";

import { isAuthenticated } from "../../services/authService";

import "./AdminPage.scss";

const AdminPage = () => {
    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formOpen, setFormOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        getProjects()
            .then(setProjects)
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    const handleError = (error) => {
        if (!isAuthenticated()) {
            navigate("/admin/login", { replace: true });
            return;
        }

        setError(error.message);
    };

    const handleAdd = () => {
        setSelectedProject(null);
        setError("");
        setSuccess("");
        setFormOpen(true);
    };

    const handleEdit = (project) => {
        setSelectedProject(project);
        setError("");
        setSuccess("");
        setFormOpen(true);
    };

    const handleClose = () => {
        setFormOpen(false);
        setSelectedProject(null);
    };

    const handleSave = async (projectData) => {
        if (saving) return;

        setSaving(true);
        setError("");
        setSuccess("");

        try {
            if (selectedProject) {
                const id =
                    selectedProject.id || selectedProject._id;

                await updateProject(id, projectData);

                setSuccess("Projet modifié avec succès.");
            } else {
                await createProject(projectData);

                setSuccess("Projet ajouté avec succès.");
            }

            handleClose();

            const updatedProjects = await getProjects();
            setProjects(updatedProjects);

        } catch (error) {
            handleError(error);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (project) => {
        if (deleting) return;

        const confirmed = window.confirm(
            `Voulez-vous vraiment supprimer "${project.title}" ?`
        );

        if (!confirmed) return;

        setDeleting(true);
        setError("");
        setSuccess("");

        try {
            const id = project.id || project._id;

            await deleteProject(id);

            setProjects((previous) =>
                previous.filter(
                    (item) => (item.id || item._id) !== id
                )
            );

            setSuccess("Projet supprimé avec succès.");

        } catch (error) {
            handleError(error);
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="admin-page">
            <AdminHeader />

            <main className="admin-main">
                <div className="admin-main__heading">
                    <div>
                        <h1>Mes projets</h1>
                        <p>Gérez les projets de votre portfolio.</p>
                    </div>

                    <button
                        className="admin-button primary"
                        onClick={handleAdd}
                    >
                        + Ajouter un projet
                    </button>
                </div>

                {error && !formOpen && (
                    <p className="admin-error" role="alert">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="admin-success" role="status">
                        {success}
                    </p>
                )}

                {loading ? (
                    <p>Chargement des projets...</p>
                ) : (
                    <ProjectTable
                        projects={projects}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
            </main>

            {formOpen && (
                <ProjectForm
                    project={selectedProject}
                    onSubmit={handleSave}
                    onClose={handleClose}
                    saving={saving}
                />
            )}

            {formOpen && error && (
                <div className="admin-form-error" role="alert">
                    {error}
                </div>
            )}
        </div>
    );
};

export default AdminPage;