import express from "express";
import rateLimit from "express-rate-limit";
import validateLogin from "../validators/authValidator.js";

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Trop de tentatives de connexion. Réessayez dans 15 minutes."
    }
});

const createAuthRoutes = (authController) => {
    const router = express.Router();

    router.post("/login", loginLimiter, validateLogin, (req, res, next) => {
        authController.login(req, res, next);
    });

    return router;
};

export default createAuthRoutes;