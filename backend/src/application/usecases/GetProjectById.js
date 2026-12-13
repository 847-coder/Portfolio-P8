class GetProjectById {
    constructor(repository) {
        this.repository = repository;
    }

    async execute(id) {
        return await this.repository.findById(id);
    }
}

export default GetProjectById;