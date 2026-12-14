import { Routes, Route, Link, Outlet } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import SEO from "./components/SEO";

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectPage from "./pages/ProjectPage";

import LoginPage from "./pages/admin/LoginPage";
import AdminPage from "./pages/admin/AdminPage";
import ProtectedRoute from "./components/admin/ProtectedRoute";

import "./App.css";

const PublicLayout = () => {
    return (
        <div className="app">
            <Header />

            <Outlet />

            <Footer github="https://github.com/847-coder" linkedin="" />
        </div>
    );
};

const App = () => {
    const email = "wassimbentafat646@gmail.com";

    return (
        <Routes>
            <Route element={<PublicLayout />}>

                <Route
                    path="/"
                    element={
                        <>
                            <SEO
                                title="Wassim Bentafat | Développeur Full-Stack Junior à Paris"
                                description="Portfolio de Wassim Bentafat, développeur Full-Stack junior à Paris. JavaScript, React, Node.js, Express et MongoDB."
                            />

                            <Home email={email} />
                        </>
                    }
                />

                <Route
                    path="/about"
                    element={
                        <>
                            <SEO
                                title="À propos | Wassim Bentafat"
                                description="Découvrez mon parcours chez OpenClassrooms, mon expertise en développement web et mes ambitions en cybersécurité et DevSecOps."
                            />

                            <AboutPage />
                        </>
                    }
                />

                <Route
                    path="/skills"
                    element={
                        <>
                            <SEO
                                title="Compétences Full-Stack | Wassim Bentafat"
                                description="Mes compétences en JavaScript, React, Node.js, Express, MongoDB, API REST, Git et Clean Architecture."
                            />

                            <SkillsPage />
                        </>
                    }
                />

                <Route
                    path="/projects"
                    element={
                        <>
                            <SEO
                                title="Projets de développement web | Wassim Bentafat"
                                description="Découvrez mes projets front-end, back-end et Full-Stack, notamment Sophie Bluel et Mon Vieux Grimoire."
                            />

                            <ProjectsPage />
                        </>
                    }
                />

                <Route
                    path="/projects/:id"
                    element={<ProjectPage />}
                />

                <Route
                    path="/contact"
                    element={
                        <>
                            <SEO
                                title="Contact | Wassim Bentafat"
                                description="Contactez Wassim Bentafat, développeur Full-Stack junior à Paris, pour une opportunité professionnelle."
                            />

                            <main>
                                <Contact email={email} />
                            </main>
                        </>
                    }
                />

                <Route
                    path="*"
                    element={
                        <>
                            <SEO
                                title="Page introuvable | Wassim Bentafat"
                                description="Cette page est introuvable."
                                noIndex={true}
                            />

                            <main className="page">
                                <h1>Page introuvable</h1>
                                <Link to="/">Retour à l'accueil</Link>
                            </main>
                        </>
                    }
                />

            </Route>

            <Route
                path="/admin/login"
                element={
                    <>
                        <SEO
                            title="Connexion administrateur"
                            description="Espace de connexion administrateur."
                            noIndex={true}
                        />

                        <LoginPage />
                    </>
                }
            />

            <Route
                path="/admin"
                element={
                    <>
                        <SEO
                            title="Administration du portfolio"
                            description="Espace d'administration du portfolio."
                            noIndex={true}
                        />

                        <ProtectedRoute>
                            <AdminPage />
                        </ProtectedRoute>
                    </>
                }
            />
        </Routes>
    );
};

export default App;