import Skills from "../components/Skills";
import "./Pages.scss";

const SkillsPage = () => {
    return (
        <main className="page">
            <h1>Mes compétences techniques</h1>

            <p className="page_description">
                Découvrez les technologies que j'utilise.
            </p>

            <Skills
                title="Développement web"
                description="Mes principales compétences."
            />

            <section className="page_section">
                <h2>Mes méthodes de développement</h2>

                <ul>
                    <li>Programmation orientée composants</li>
                    <li>Conception d'API REST</li>
                    <li>Gestion de versions avec Git</li>
                    <li>Responsive design</li>
                    <li>Tests avec Postman</li>
                    <li>Gestion de projet Kanban</li>
                </ul>
            </section>
        </main>
    );
};

export default SkillsPage;