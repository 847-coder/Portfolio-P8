import { Routes, Route, Link } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectPage from "./pages/ProjectPage";

import "./App.css";

const App = () => {
    const email = "ton-email@example.com";

    return (
        <div className="app">
            <Header />

            <Routes>
                <Route
                    path="/"
                    element={<Home email={email} />}
                />

                <Route
                    path="/about"
                    element={<AboutPage />}
                />

                <Route
                    path="/skills"
                    element={<SkillsPage />}
                />

                <Route
                    path="/projects"
                    element={<ProjectsPage />}
                />

                <Route
                    path="/projects/:id"
                    element={<ProjectPage />}
                />

                <Route
                    path="/contact"
                    element={
                        <main>
                            <Contact email={email} />
                        </main>
                    }
                />

                <Route
                    path="*"
                    element={
                        <main className="page">
                            <h1>Page introuvable</h1>
                            <Link to="/">
                                Retour à l'accueil
                            </Link>
                        </main>
                    }
                />
            </Routes>

            <Footer
                github=""
                linkedin=""
            />
        </div>
    );
};

export default App;