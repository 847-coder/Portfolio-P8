import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

class LoginAdmin {
    constructor(repository) {
        this.repository = repository;
    }

    async execute(email, password) {
        const admin = await this.repository.findByEmail(
            email.trim().toLowerCase()
        );

        if (!admin) {
            return null;
        }

        const validPassword = await bcrypt.compare(
            password,
            admin.password
        );

        if (!validPassword) {
            return null;
        }

        const token = jwt.sign(
            {
                userId: admin.id,
                role: "admin"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h",
                algorithm: "HS256"
            }
        );

        return { token };
    }
}

export default LoginAdmin;