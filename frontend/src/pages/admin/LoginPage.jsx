import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../../services/authService";
import "./LoginPage.scss";

const LoginPage = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await loginAdmin(email, password);
            navigate("/admin", { replace: true });
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="admin-login">
            <div className="admin-login__content">
                <h1>Portfolio</h1>
                <p>Administration</p>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="admin-email">
                        Adresse e-mail
                    </label>

                    <input
                        id="admin-email"
                        type="email"
                        placeholder="Votre adresse e-mail"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="admin-password">
                        Mot de passe
                    </label>

                    <div className="admin-login__password">
                        <input
                            id="admin-password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Votre mot de passe"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "Masquer" : "Afficher"}
                        </button>
                    </div>

                    {error && (
                        <span className="admin-login__error" role="alert">
                            {error}
                        </span>
                    )}

                    <button
                        type="submit"
                        className="admin-login__submit"
                        disabled={loading}
                    >
                        {loading ? "Connexion..." : "Se connecter"}
                    </button>
                </form>
            </div>
        </main>
    );
};

export default LoginPage;