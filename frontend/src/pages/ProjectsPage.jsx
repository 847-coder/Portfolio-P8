import ProjectCard from "../components/ProjectCard";
import projects from "../data/projects";
import "./Pages.scss";

const ProjectsPage = () => {
    return (
        <main className="page">
            <h1>Mes projets</h1>

            <p className="page_description">
                Découvrez les applications et sites web
                que j'ai développés.
            </p>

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