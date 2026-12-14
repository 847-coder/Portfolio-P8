import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Token manquant"
            });
        }

        const token = authorization.slice(7).trim();

        const decodedToken = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        if (decodedToken.role !== "admin") {
            return res.status(403).json({
                message: "Accès interdit"
            });
        }

        req.auth = decodedToken;

        next();

    } catch (error) {
        console.error("Erreur JWT :", error.name, error.message);

        return res.status(401).json({
            message: "Token invalide ou expiré"
        });
    }
};

export default auth;