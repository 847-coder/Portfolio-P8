import express from "express";
import auth from "../middlewares/auth.js";

import {
    validateCreateProject,
    validateUpdateProject
} from "../validators/projectValidator.js";

const createProjectRoutes = (projectController) => {
    const router = express.Router();

    // Routes publiques
    router.get("/", (req, res, next) => {
        projectController.getAll(req, res, next);
    });

    router.get("/:id", (req, res, next) => {
        projectController.getById(req, res, next);
    });

    // Routes protégées et validées
    router.post("/", auth, validateCreateProject, (req, res, next) => {
        projectController.create(req, res, next);
    });

    router.put("/:id", auth, validateUpdateProject, (req, res, next) => {
        projectController.update(req, res, next);
    });

    router.delete("/:id", auth, (req, res, next) => {
        projectController.delete(req, res, next);
    });

    return router;
};

export default createProjectRoutes;