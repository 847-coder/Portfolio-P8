import { z } from "zod";

const projectSchema = z.object({
    title: z.string().trim().min(1).max(100),
    description: z.string().trim().min(1).max(5000),
    technologies: z.array(z.string()).optional(),
    images: z.array(z.string()).optional(),
    githubLink: z.string().url(),
    category: z.string().max(100).optional(),
    context: z.string().max(5000).optional(),
    features: z.array(z.string()).optional()
}).strict();

const updateProjectSchema = projectSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: "Aucune modification fournie" }
);

const validateProject = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            message: "Données invalides",
            errors: result.error.issues
        });
    }

    req.body = result.data;
    next();
};

export const validateCreateProject = validateProject(projectSchema);
export const validateUpdateProject = validateProject(updateProjectSchema);