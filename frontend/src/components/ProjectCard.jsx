import { Link } from "react-router-dom";
import Carousel from "./Carousel";
import "./ProjectCard.scss";

const ProjectCard = ({ project, featured = false }) => {
    const {
        id,
        title,
        category,
        description,
        technologies,
        images
    } = project;

    const Heading = featured ? "h3" : "h2";

    return (
        <article className={`project-card card ${featured ? "project-card--featured" : ""}`}>
            {featured ? (
                <Carousel images={images} title={title} />
            ) : (
                <img
                    src={images[0]}
                    alt={`Aperçu de ${title}`}
                    loading="lazy"
                />
            )}

            <div className="project-card_content">
                <span className="section-label">
                    {category}
                </span>

                <Heading>{title}</Heading>

                <p className="section-description">
                    {description}
                </p>

                <div className="project-card_technologies">
                    {technologies.map((technology) => (
                        <span key={technology} className="tag">
                            {technology}
                        </span>
                    ))}
                </div>

                <Link
                    to={`/projects/${id}`}
                    className="btn btn-primary"
                >
                    Voir le projet →
                </Link>
            </div>
        </article>
    );
};

export default ProjectCard;