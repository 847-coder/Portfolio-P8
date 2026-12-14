import ProjectRepository from "../../domain/repositories/ProjectRepository.js";
import Project from "../../domain/entities/Project.js";
import ProjectModel from "../models/ProjectModel.js";

class MongoProjectRepository extends ProjectRepository {
    async findAll() {
        const projects = await ProjectModel.find();

        return projects.map((project) => new Project(
            project._id.toString(),
            project.title,
            project.description,
            project.technologies,
            project.images,
            project.githubLink,
            project.category,
            project.context,
            project.features
        ));
    }

    async findById(id) {
        const project = await ProjectModel.findById(id);

        if (!project) {
            return null;
        }

        return new Project(
            project._id.toString(),
            project.title,
            project.description,
            project.technologies,
            project.images,
            project.githubLink,
            project.category,
            project.context,
            project.features
        );
    }

    async create(project) {
        const newProject = await ProjectModel.create(project);

        return this.findById(newProject._id);
    }

    async update(id, project) {
        const updatedProject = await ProjectModel.findByIdAndUpdate(
            id,
            project,
            { new: true, runValidators: true }
        );

        if (!updatedProject) {
            return null;
        }

        return this.findById(updatedProject._id);
    }

    async delete(id) {
        const deletedProject = await ProjectModel.findByIdAndDelete(id);

        return deletedProject !== null;
    }
}

export default MongoProjectRepository;