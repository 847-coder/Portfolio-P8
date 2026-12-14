import "./Header.scss";
import { Link } from "react-router-dom";
import { useState } from "react";
import { isAuthenticated } from "../services/authService";

const navLinks = [
    { label: "À propos", path: "/about" },
    { label: "Compétences", path: "/skills" },
    { label: "Projets", path: "/projects" },
    { label: "Contact", path: "/contact" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="header container">

            <Link to="/" className="header_logo">
                WB<span>.</span>
            </Link>

            <button
                className="header_menu-button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Ouvrir ou fermer le menu"
                aria-expanded={menuOpen}
                aria-controls="header-navigation"
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            <nav
                id="header-navigation"
                className={`header_nav ${menuOpen ? "open" : ""}`}
            >
                {navLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setMenuOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}

                <Link
                    to={isAuthenticated() ? "/admin" : "/admin/login"}
                    onClick={() => setMenuOpen(false)}
                >
                    {isAuthenticated() ? "Administration" : "Connexion"}
                </Link>
            </nav>

        </header>
    );
};

export default Header;