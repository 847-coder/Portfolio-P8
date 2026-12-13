class AuthController {
    constructor(loginAdmin) {
        this.loginAdmin = loginAdmin;
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body || {};

            if (
                typeof email !== "string" ||
                typeof password !== "string" ||
                !email.trim() ||
                !password
            ) {
                return res.status(400).json({
                    message: "Email et mot de passe obligatoires"
                });
            }

            const result = await this.loginAdmin.execute(
                email,
                password
            );

            if (!result) {
                return res.status(401).json({
                    message: "Identifiants incorrects"
                });
            }

            res.status(200).json(result);

        } catch (error) {
            next(error);
        }
    }
}

export default AuthController;