import aboutImage from "../assets/about-code.webp";
import "./Pages.scss";

const AboutPage = () => {
    return (
        <main className="page">
            <h1>À propos de moi</h1>

            <div className="page_about">
                <div>
                    <h2>Qui suis-je ?</h2>

                    <p>
                        Je suis Wassim Bentafat, développeur web
                        Full-Stack junior basé à Paris, passionné par
                        les nouvelles technologies et la cybersécurité.
                    </p>

                    <h2>Mon parcours</h2>

                    <p>
                        Ma formation OpenClassrooms m'a permis
                        d'acquérir des compétences en développement
                        front-end et back-end, ainsi qu'en gestion
                        de projet.
                    </p>

                    <h2>Mon expertise technique</h2>

                    <p>
                        Je développe des applications web avec
                        JavaScript, React, Node.js, Express et MongoDB.
                        Je m'intéresse particulièrement aux API REST,
                        à la sécurité et à l'architecture logicielle.
                    </p>

                    <h2>Mes réalisations</h2>

                    <p>
                        Mes projets Sophie Bluel et Mon Vieux Grimoire
                        m'ont permis de développer mes compétences
                        en création d'interfaces dynamiques,
                        en authentification et en gestion de données.
                        J'ai également conçu un portfolio Full-Stack
                        permettant de gérer mes projets depuis
                        une interface administrateur.
                    </p>

                    <h2>Ma méthode de travail</h2>

                    <p>
                        Je privilégie un code structuré,
                        maintenable et réutilisable.
                        J'utilise les méthodes Agile, Git et
                        la séparation des responsabilités pour
                        organiser mes développements.
                    </p>

                    <h2>Mes ambitions professionnelles</h2>

                    <p>
                        Je souhaite approfondir mes compétences
                        en développement logiciel, en DevSecOps
                        et en cybersécurité afin de concevoir
                        des applications performantes et sécurisées.
                    </p>
                </div>

                <img
                    src={aboutImage}
                    alt="Environnement de développement web"
                />
            </div>
        </main>
    );
};

export default AboutPage;