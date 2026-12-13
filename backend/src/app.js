import express from "express";
import helmet from "helmet";
import cors from "cors";

// Repositories
import MongoProjectRepository from "./infrastructure/repositories/MongoProjectRepository.js";
import MongoAdminRepository from "./infrastructure/repositories/MongoAdminRepository.js";

// Use cases - Projects
import GetProjects from "./application/usecases/GetProjects.js";
import GetProjectById from "./application/usecases/GetProjectById.js";
import CreateProject from "./application/usecases/CreateProject.js";
import UpdateProject from "./application/usecases/UpdateProject.js";
import DeleteProject from "./application/usecases/DeleteProject.js";

// Use case - Authentication
import LoginAdmin from "./application/usecases/LoginAdmin.js";

// Controllers
import ProjectController from "./presentation/controllers/ProjectController.js";
import AuthController from "./presentation/controllers/AuthController.js";

// Routes
import createProjectRoutes from "./presentation/routes/ProjectRoutes.js";
import createAuthRoutes from "./presentation/routes/AuthRoutes.js";

const app = express();

// Middlewares
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(helmet());
app.use(express.json());

// Repositories
const projectRepository = new MongoProjectRepository();
const adminRepository = new MongoAdminRepository();

// Use cases - Projects
const getProjects = new GetProjects(projectRepository);
const getProjectById = new GetProjectById(projectRepository);
const createProject = new CreateProject(projectRepository);
const updateProject = new UpdateProject(projectRepository);
const deleteProject = new DeleteProject(projectRepository);

// Use case - Authentication
const loginAdmin = new LoginAdmin(adminRepository);

// Controllers
const projectController = new ProjectController(
    getProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject
);

const authController = new AuthController(loginAdmin);

// Routes
app.use("/api/projects", createProjectRoutes(projectController));
app.use("/api/auth", createAuthRoutes(authController));

// Gestion des erreurs
app.use((error, req, res, next) => {
    console.error(error);

    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: "Données invalides"
        });
    }

    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Identifiant invalide"
        });
    }

    res.status(500).json({
        message: "Erreur interne du serveur"
    });
});

export default app;