import { Routes, Route, Link, Outlet } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Contact from "./components/Contact";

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
                <Route path="/" element={<Home email={email} />} />

                <Route path="/about" element={<AboutPage />} />

                <Route path="/skills" element={<SkillsPage />} />

                <Route path="/projects" element={<ProjectsPage />} />

                <Route path="/projects/:id" element={<ProjectPage />} />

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
                            <Link to="/">Retour à l'accueil</Link>
                        </main>
                    }
                />
            </Route>

            <Route
                path="/admin/login"
                element={<LoginPage />}
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute>
                        <AdminPage />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
};

export default App;