import "./Hero.scss";
import aboutImage from "../assets/about-code.webp";

const Hero = ({ title, highlight, description }) => {
    return (
        <section className="hero container" id="home">
            <div className="hero_left">
                <span className="hero_badge">
                    ● PORTFOLIO DÉVELOPPEUR WEB
                </span>

                <h1>
                    {title} <span>{highlight}</span>
                </h1>

                <p>{description}</p>

                <div className="hero_buttons">
                    <a href="#projects" className="btn btn-primary">
                        Découvrir mes projets ↗
                    </a>

                    <a href="#contact" className="btn btn-secondary">
                        Me contacter
                    </a>
                </div>
            </div>

            <div className="hero_right">
                <img
                    src={aboutImage}
                    alt="Écran de développement web avec Visual Studio Code"
                />
            </div>
        </section>
    );
};

export default Hero;