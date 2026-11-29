import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import projects from "../data/projects";
import "./Projects.scss";

const Projects = ({ title, highlight, description }) => {
    const featuredProject = projects[0];

    if (!featuredProject) return null;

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

            <ProjectCard project={featuredProject} featured />

            <Link className="btn btn-secondary projects_all" to="/projects">
                Voir tous les projets →
            </Link>
        </section>
    );
};

export default Projects;