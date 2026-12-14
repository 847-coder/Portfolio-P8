import "dotenv/config";
import app from "./app.js";
import connectDB from "./infrastructure/database/mongodb.js";

const PORT = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Serveur démarré sur le port ${PORT}`);
        });
    } catch (error) {
        console.error("Erreur de démarrage :", error);
        process.exit(1);
    }
};

startServer();