import aboutImage from "../assets/about-code.png";
import "./Pages.scss";

const AboutPage = () => {
    return (
        <main className="page">
            <h1>À propos de moi</h1>

            <div className="page_about">
                <div>
                    <h2>Mon parcours</h2>

                    <p>
                        Je suis développeur web, formé
                        au développement front-end et back-end.
                    </p>

                    <p>
                        Ma formation OpenClassrooms m'a
                        permis de développer des applications
                        web et de concevoir des API REST.
                    </p>

                    <h2>Ma méthode de travail</h2>

                    <p>
                        Je privilégie un code structuré,
                        maintenable et réutilisable.
                    </p>
                </div>

                <img
                    src={aboutImage}
                    alt="Environnement de développement"
                />
            </div>
        </main>
    );
};

export default AboutPage;