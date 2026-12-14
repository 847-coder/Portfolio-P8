import { Link, useNavigate } from "react-router-dom";
import { logoutAdmin } from "../../services/authService";

const AdminHeader = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutAdmin();
        navigate("/admin/login", { replace: true });
    };

    return (
        <header className="admin-header">
            <div className="admin-header__brand">
                <h2>Portfolio</h2>
                <span>Administration</span>
            </div>

            <nav className="admin-header__nav">
                <Link to="/" className="admin-button secondary">
                    Voir le portfolio
                </Link>

                <button
                    className="admin-button secondary"
                    onClick={handleLogout}
                >
                    Déconnexion
                </button>
            </nav>
        </header>
    );
};

export default AdminHeader;
