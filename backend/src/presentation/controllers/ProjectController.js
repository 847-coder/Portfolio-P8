class ProjectController {
    constructor(
        getProjects,
        getProjectById,
        createProject,
        updateProject,
        deleteProject
    ) {
        this.getProjects = getProjects;
        this.getProjectById = getProjectById;
        this.createProject = createProject;
        this.updateProject = updateProject;
        this.deleteProject = deleteProject;
    }

    async getAll(req, res, next) {
        try {
            const projects = await this.getProjects.execute();
            res.status(200).json(projects);
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const project = await this.getProjectById.execute(req.params.id);

            if (!project) {
                return res.status(404).json({
                    message: "Projet introuvable"
                });
            }

            res.status(200).json(project);
        } catch (error) {
            next(error);
        }
    }

    async create(req, res, next) {
        try {
            const project = await this.createProject.execute(req.body);

            res.status(201).json(project);
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const project = await this.updateProject.execute(
                req.params.id,
                req.body
            );

            if (!project) {
                return res.status(404).json({
                    message: "Projet introuvable"
                });
            }

            res.status(200).json(project);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const deleted = await this.deleteProject.execute(req.params.id);

            if (!deleted) {
                return res.status(404).json({
                    message: "Projet introuvable"
                });
            }

            res.status(200).json({
                message: "Projet supprimé avec succès"
            });
        } catch (error) {
            next(error);
        }
    }
}

export default ProjectController;