import "./About.scss";
import { Link } from "react-router-dom";

const About = ({ title, highlight, description }) => {
    return (
        <section className="about container section" id="about">
            <div className="about_content">
                <span className="section-label">
                    01 — À propos
                </span>

                <h2 className="section-title">
                    {title} <span>{highlight}</span>
                </h2>

                <p className="section-description">
                    {description}
                </p>

                <Link to="/about" className="btn btn-secondary">
                    En savoir plus ↗
                </Link>
            </div>

            <div className="about_approach card">
                <h3>Ma démarche</h3>

                <p className="section-description">
                    Concevoir des applications modernes,
                    accessibles et performantes, en privilégiant
                    un code propre, structuré et maintenable.
                </p>
            </div>
        </section>
    );
};

export default About;