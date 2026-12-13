class GetProjects {
    constructor(repository) {
        this.repository = repository;
    }

    async execute() {
        return await this.repository.findAll();
    }
}

export default GetProjects;