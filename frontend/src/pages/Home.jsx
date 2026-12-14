import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

const Home = ({ email }) => {
    return (
        <main>
            <Hero
                title="Développeur Full-Stack"
                highlight="junior à Paris."
                description="Je conçois des applications web modernes avec JavaScript, React, Node.js et MongoDB. Passionné par le développement logiciel, la cybersécurité et le DevSecOps."
            />

            <About
                title="Un développeur"
                highlight="passionné."
                description="Formé chez OpenClassrooms, je développe des applications web front-end et back-end en associant rigueur technique, qualité du code et expérience utilisateur."
            />

            <Skills
                title="Mes compétences"
                highlight="techniques."
                description="Découvrez les technologies et méthodes que j'utilise : React, Node.js, Express, MongoDB, API REST, Git et méthodologie Agile."
            />

            <Projects
                title="Mes projets"
                highlight="de développement web."
                description="Découvrez mes réalisations en développement front-end, back-end et Full-Stack, de la conception d'interfaces dynamiques à la création d'API sécurisées."
            />

            <Contact email={email} />
        </main>
    );
};

export default Home;