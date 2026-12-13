import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        technologies: {
            type: [String],
            default: []
        },
        images: {
            type: [String],
            default: []
        },
        githubLink: {
            type: String,
            required: true
        },
        category: {
            type: String,
            default: ""
        },
        context: {
            type: String,
            default: ""
        },
        features: {
            type: [String],
            default: []
        }
    },
    {
        timestamps: true
    }
);

const ProjectModel = mongoose.model("Project", projectSchema);

export default ProjectModel;