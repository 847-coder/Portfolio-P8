import Skills from "../components/Skills";
import "./Pages.scss";

const SkillsPage = () => {
    return (
        <main className="page">
            <h1>Mes compétences en développement Full-Stack</h1>

            <p className="page_description">
                Découvrez mes compétences en développement web
                front-end et back-end, notamment avec JavaScript,
                React, Node.js, Express et MongoDB.
            </p>

            <Skills
                title="Technologies de développement web"
                description="Les principales technologies que j'utilise."
            />

            <section className="page_section">
                <h2>Mes méthodes de développement</h2>

                <ul>
                    <li>Programmation orientée composants</li>
                    <li>Conception d'API REST</li>
                    <li>Gestion de versions avec Git et GitHub</li>
                    <li>Responsive design</li>
                    <li>Tests avec Postman</li>
                    <li>Gestion de projet Agile et Kanban</li>
                    <li>Clean Architecture</li>
                    <li>Authentification et sécurisation des API</li>
                    <li>Gestion de bases de données NoSQL</li>
                </ul>
            </section>

            <section className="page_section">
                <h2>Mes compétences comportementales</h2>

                <ul>
                    <li>Autonomie</li>
                    <li>Rigueur</li>
                    <li>Organisation</li>
                    <li>Capacité d'apprentissage</li>
                    <li>Résolution de problèmes</li>
                    <li>Adaptabilité</li>
                </ul>
            </section>
        </main>
    );
};

export default SkillsPage;