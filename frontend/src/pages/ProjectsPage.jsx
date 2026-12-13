import { useState, useEffect } from "react";
import ProjectCard from "../components/ProjectCard";
import { getProjects } from "../services/projectService";
import "./Pages.scss";

const ProjectsPage = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getProjects()
            .then((data) => setProjects(data))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main className="page">
            <h1>Mes projets</h1>

            <p className="page_description">
                Découvrez les applications et sites web
                que j'ai développés.
            </p>

            {loading && <p>Chargement des projets...</p>}

            {error && <p>{error}</p>}

            <div className="page_projects">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}
            </div>
        </main>
    );
};

export default ProjectsPage;