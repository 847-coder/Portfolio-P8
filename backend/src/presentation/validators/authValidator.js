import { z } from "zod";

const authSchema = z.object({
    email: z.string().trim().email().max(254),
    password: z.string().min(1).max(72).refine(
        (password) => Buffer.byteLength(password, "utf8") <= 72,
        { message: "Mot de passe trop long" }
    )
}).strict();

const validateLogin = (req, res, next) => {
    const result = authSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Identifiants invalides",
            errors: result.error.issues
        });
    }

    req.body = result.data;
    next();
};

export default validateLogin;