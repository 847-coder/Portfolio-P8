const ProjectTable = ({ projects, onEdit, onDelete }) => {
    if (projects.length === 0) {
        return (
            <p className="admin-empty">
                Aucun projet disponible.
            </p>
        );
    }

    return (
        <div className="admin-table-wrapper">
            <table className="admin-table">
                <thead>
                    <tr>
                        <th>Aperçu</th>
                        <th>Titre</th>
                        <th>Technologies</th>
                        <th>Catégorie</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {projects.map((project) => (
                        <tr key={project.id || project._id}>
                            <td>
                                {project.images?.[0] ? (
                                    <img
                                        className="admin-table__image"
                                        src={project.images[0]}
                                        alt={project.title}
                                    />
                                ) : (
                                    <span>Aucune image</span>
                                )}
                            </td>

                            <td className="admin-table__title">
                                {project.title}
                            </td>

                            <td>
                                <div className="admin-tags">
                                    {project.technologies?.map((tech, index) => (
                                        <span key={index}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </td>

                            <td>{project.category || "—"}</td>

                            <td>
                                <div className="admin-actions">
                                    <button
                                        className="admin-button secondary"
                                        onClick={() => onEdit(project)}
                                    >
                                        Modifier
                                    </button>

                                    <button
                                        className="admin-button danger"
                                        onClick={() => onDelete(project)}
                                    >
                                        Supprimer
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProjectTable;    