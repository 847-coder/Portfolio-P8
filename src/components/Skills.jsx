import "./Skills.scss";
import { skills } from "../data/skills";

const Skills = ({ title, description }) => {
    const skills = [
        {
            id: 1,
            title: "Front-end",
            icon: "</>",
            description: "Création d'interfaces fluides, responsives et interactives.",
            technologies: ["HTML", "CSS", "JavaScript", "React"],
            className: "skills_frontend"
        },
        {
            id: 2,
            title: "Back-end",
            icon: "{ }",
            description: "Développement d'API et gestion de la logique métier.",
            technologies: ["Node.js", "Express", "MongoDB", "REST API"],
            className: "skills_backend"
        },
        {
            id: 3,
            title: "Outils & méthodes",
            icon: "⌘",
            description: "Organisation du code, tests et collaboration sur les projets.",
            technologies: ["Git", "GitHub", "Postman", "Figma"],
            className: "skills_tools"
        }
    ];

    return (
        <section className="skills" id="skills">
            <h2>{title}</h2>
            <p>{description}</p>

            <div className="skills_container">
                {skills.map((skill) => (
                    <div
                        key={skill.id}
                        className={`skills_card ${skill.className}`}
                    >
                        <div className="skills_icon" aria-hidden="true">
                            {skill.icon}
                        </div>

                        <h3>{skill.title}</h3>
                        <p>{skill.description}</p>

                        <div className="skills_technologies">
                            {skill.technologies.map((technology) => (
                                <span key={technology}>
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;