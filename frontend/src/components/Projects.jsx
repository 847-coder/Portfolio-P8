import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import { getProjects } from "../services/projectService";
import "./Projects.scss";

const Projects = ({ title, highlight, description }) => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getProjects()
            .then((data) => setProjects(data))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));
    }, []);

    const featuredProject = projects[0];

    return (
        <section className="projects container section" id="projects">
            <span className="section-label">
                03 — Projets
            </span>

            <h2 className="section-title">
                {title} <span>{highlight}</span>
            </h2>

            <p className="section-description">
                {description}
            </p>

            {loading && <p>Chargement des projets...</p>}

            {error && <p>{error}</p>}

            {featuredProject && (
                <ProjectCard project={featuredProject} featured />
            )}

            <Link className="btn btn-secondary projects_all" to="/projects">
                Voir tous les projets →
            </Link>
        </section>
    );
};

export default Projects;