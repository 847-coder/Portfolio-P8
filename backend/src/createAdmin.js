import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import AdminModel from "./infrastructure/models/AdminModel.js";

async function createAdmin() {
    try {
        const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password || password.length < 12) {
            throw new Error("Identifiants manquants ou mot de passe trop court");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        const existingAdmin = await AdminModel.findOne({ email });

        if (existingAdmin) {
            console.log("Cet administrateur existe déjà");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await AdminModel.create({
            email,
            password: hashedPassword
        });

        console.log("Administrateur créé avec succès");

    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();