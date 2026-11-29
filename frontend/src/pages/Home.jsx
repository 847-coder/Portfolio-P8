import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

const Home = ({ email }) => {
    return (
        <main>
            <Hero
                title="Je transforme des idées en"
                highlight="expériences web."
                description="Développeur web passionné par la conception d'applications modernes, performantes et accessibles."
            />

            <About
                title="Un développeur"
                highlight="passionné."
                description="Passionné par le développement web et les nouvelles technologies, je conçois des applications en associant créativité, rigueur technique et expérience utilisateur."
            />

            <Skills
                title="Mes outils"
                highlight="pour créer."
                description="Les technologies et méthodes que j'utilise pour concevoir mes applications web."
            />

            <Projects
                title="Mes"
                highlight="réalisations."
                description="Découvrez une sélection de mes projets de développement web."
            />

            <Contact email={email} />
        </main>
    );
};

export default Home;