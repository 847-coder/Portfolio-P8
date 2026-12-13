class Project {
    constructor(
        id,
        title,
        description,
        technologies,
        images,
        githubLink,
        category,
        context,
        features
    ) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.technologies = technologies;
        this.images = images;
        this.githubLink = githubLink;
        this.category = category;
        this.context = context;
        this.features = features;
    }
}

export default Project;