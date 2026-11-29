import { Link } from "react-router-dom";
import "./Footer.scss";

const Footer = ({ github, linkedin }) => {
    return (
        <footer className="footer">
            <div className="footer_content">
                <div>
                    <h2>Mon Portfolio</h2>
                    <p>Développeur web</p>
                </div>

                <nav aria-label="Navigation du pied de page">
                    <Link to="/">Accueil</Link>
                    <Link to="/about">À propos</Link>
                    <Link to="/skills">Compétences</Link>
                    <Link to="/projects">Projets</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

                <div className="footer_social">
                    {github && (
                        <a
                            href={github}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub
                        </a>
                    )}

                    {linkedin && (
                        <a
                            href={linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                        </a>
                    )}
                </div>
            </div>

            <div className="footer_bottom">
                © {new Date().getFullYear()} Mon Portfolio.
                Tous droits réservés.
            </div>
        </footer>
    );
};

export default Footer;