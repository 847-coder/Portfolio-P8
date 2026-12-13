import { useState } from "react";

const ProjectForm = ({ project, onSubmit, onClose, saving }) => {
    const [form, setForm] = useState({
        title: project?.title || "",
        description: project?.description || "",
        category: project?.category || "",
        githubLink: project?.githubLink || "",
        context: project?.context || "",
        technologies: project?.technologies?.join(", ") || "",
        images: project?.images?.join("\n") || "",
        features: project?.features?.join("\n") || "",
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const toArray = (value, separator) => {
        return value
            .split(separator)
            .map((item) => item.trim())
            .filter(Boolean);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        onSubmit({
            title: form.title.trim(),
            description: form.description.trim(),
            category: form.category.trim(),
            githubLink: form.githubLink.trim(),
            context: form.context.trim(),
            technologies: toArray(form.technologies, ","),
            images: toArray(form.images, "\n"),
            features: toArray(form.features, "\n"),
        });
    };

    return (
        <div className="admin-modal-overlay">
            <section
                className="admin-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-form-title"
            >
                <div className="admin-modal__header">
                    <h2 id="project-form-title">
                        {project
                            ? "Modifier le projet"
                            : "Ajouter un projet"}
                    </h2>

                    <button
                        type="button"
                        className="admin-modal__close"
                        onClick={onClose}
                        disabled={saving}
                        aria-label="Fermer"
                    >
                        ✕
                    </button>
                </div>

                <form
                    className="admin-form"
                    onSubmit={handleSubmit}
                >
                    <label>
                        Titre du projet
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Nom du projet"
                            maxLength={100}
                            required
                        />
                    </label>

                    <label>
                        Catégorie
                        <input
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            placeholder="Développement full-stack"
                            maxLength={100}
                        />
                    </label>

                    <label>
                        Description
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={4}
                            maxLength={5000}
                            required
                        />
                    </label>

                    <label>
                        Technologies
                        <input
                            name="technologies"
                            value={form.technologies}
                            onChange={handleChange}
                            placeholder="React, Node.js, MongoDB"
                        />
                        <small>
                            Séparez les technologies par une virgule.
                        </small>
                    </label>

                    <label>
                        Lien GitHub
                        <input
                            type="url"
                            name="githubLink"
                            value={form.githubLink}
                            onChange={handleChange}
                            placeholder="https://github.com/..."
                            required
                        />
                    </label>

                    <label>
                        Images
                        <textarea
                            name="images"
                            value={form.images}
                            onChange={handleChange}
                            placeholder="/projects/image.jpg"
                            rows={3}
                        />
                        <small>
                            Une URL ou un chemin par ligne.
                        </small>
                    </label>

                    <label>
                        Contexte du projet
                        <textarea
                            name="context"
                            value={form.context}
                            onChange={handleChange}
                            rows={3}
                            maxLength={5000}
                        />
                    </label>

                    <label>
                        Fonctionnalités
                        <textarea
                            name="features"
                            value={form.features}
                            onChange={handleChange}
                            rows={3}
                        />
                        <small>
                            Une fonctionnalité par ligne.
                        </small>
                    </label>

                    <div className="admin-form__actions">
                        <button
                            type="button"
                            className="admin-button secondary"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Annuler
                        </button>

                        <button
                            type="submit"
                            className="admin-button primary"
                            disabled={saving}
                        >
                            {saving
                                ? "Enregistrement..."
                                : project
                                    ? "Enregistrer"
                                    : "Ajouter le projet"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default ProjectForm;