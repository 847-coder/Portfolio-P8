class UpdateProject {
    constructor(repository) {
        this.repository = repository;
    }

    async execute(id, project) {
        return await this.repository.update(id, project);
    }
}

export default UpdateProject;