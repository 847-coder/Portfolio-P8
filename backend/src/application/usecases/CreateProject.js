class CreateProject {
    constructor(repository) {
        this.repository = repository;
    }

    async execute(project) {
        return await this.repository.create(project);
    }
}

export default CreateProject;   