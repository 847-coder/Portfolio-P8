import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import Carousel from "../components/Carousel";
import SEO from "../components/SEO";

import { getProjectById } from "../services/projectService";

import "./Pages.scss";

import {
    SiHtml5,
    SiJavascript,
    SiReact,
    SiNodedotjs,
    SiExpress,
    SiMongodb,
    SiMongoose,
    SiJsonwebtokens,
    SiSharp
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

const technologyIcons = {
    HTML5: SiHtml5,
    CSS3: FaCss3Alt,
    JavaScript: SiJavascript,
    React: SiReact,
    "Node.js": SiNodedotjs,
    Express: SiExpress,
    MongoDB: SiMongodb,
    Mongoose: SiMongoose,
    JWT: SiJsonwebtokens,
    Sharp: SiSharp
};

const ProjectPage = () => {
    const { id } = useParams();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        setProject(null);

        getProjectById(id)
            .then((data) => setProject(data))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <main className="page">
                <SEO
                    title="Chargement du projet | Wassim Bentafat"
                    description="Découvrez mes projets de développement web."
                />

                <p>Chargement du projet...</p>
            </main>
        );
    }

    if (error || !project) {
        return (
            <main className="page">
                <SEO
                    title="Projet indisponible | Wassim Bentafat"
                    description="Ce projet est actuellement indisponible."
                    noIndex={true}
                />

                <h1>Impossible d'afficher le projet</h1>

                {error && <p>{error}</p>}

                <Link to="/projects">
                    Retour aux projets
                </Link>
            </main>
        );
    }

    return (
        <main className="page project-detail">
            <SEO
                title={`${project.title} | Wassim Bentafat`}
                description={project.description}
            />

            <Link to="/projects" className="page_back">
                ← Retour aux projets
            </Link>

            <span className="project-detail_category">
                {project.category}
            </span>

            <h1>{project.title}</h1>

            <p className="page_description">
                {project.description}
            </p>

            <Carousel
                key={project.id}
                images={project.images}
                title={project.title}
            />

            {project.context && (
                <section>
                    <h2>Contexte du projet</h2>

                    <p>{project.context}</p>
                </section>
            )}

            {project.features?.length > 0 && (
                <section>
                    <h2>Fonctionnalités développées</h2>

                    <ul>
                        {project.features.map((feature) => (
                            <li key={feature}>
                                {feature}
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <section>
                <h2>Technologies utilisées</h2>

                <div className="projects_technologies">
                    {project.technologies.map((technology) => {
                        const Icon = technologyIcons[technology];

                        return (
                            <span key={technology}>
                                {Icon && (
                                    <Icon aria-hidden="true" />
                                )}

                                {technology}
                            </span>
                        );
                    })}
                </div>
            </section>

            {project.githubLink && (
                <a
                    className="projects_button"
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Voir le code sur GitHub
                </a>
            )}
        </main>
    );
};

export default ProjectPage;