import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./infrastructure/database/mongodb.js";
import ProjectModel from "./infrastructure/models/ProjectModel.js";

async function updateProjects() {
    try {
        await connectDB();

        await ProjectModel.updateOne(
            { title: "Sophie Bluel" },
            {
                $set: {
                    category: "Développement front-end",
                    context: "Développement d'une interface dynamique pour une architecte.",
                    features: [
                        "Récupération des projets depuis une API",
                        "Filtrage dynamique des réalisations",
                        "Authentification administrateur",
                        "Ajout et suppression de projets"
                    ]
                }
            }
        );

        await ProjectModel.updateOne(
            { title: "Mon Vieux Grimoire" },
            {
                $set: {
                    category: "Développement back-end",
                    context: "Conception du back-end d'une application de notation de livres.",
                    features: [
                        "Authentification sécurisée",
                        "Création et modification des livres",
                        "Système de notation",
                        "Optimisation des images avec Sharp"
                    ]
                }
            }
        );

        console.log("Mise à jour terminée");

    } catch (error) {
        console.error(error);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

updateProjects();
