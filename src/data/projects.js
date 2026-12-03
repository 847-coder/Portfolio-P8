const projects = [
    {
        id: "sophie-bluel",
        title: "Sophie Bluel",
        category: "Développement front-end",
        description: "Création d'un portfolio dynamique pour une architecte.",
        technologies: ["HTML", "CSS", "JavaScript", "API REST"],
        images: [
            "/projects/sophie-1.jpg",
            "/projects/sophie-2.jpg",
            "/projects/sophie-3.jpg"
        ],
        context: "Développement d'une interface dynamique pour une architecte.",
        features: [
            "Récupération des projets depuis une API",
            "Filtrage dynamique des réalisations",
            "Authentification administrateur",
            "Ajout et suppression de projets"
        ],
        github: "https://github.com/847-coder/Portfolio-architecte-sophie-bluel"
    },
    {
        id: "mon-vieux-grimoire",
        title: "Mon Vieux Grimoire",
        category: "Développement back-end",
        description: "Développement d'une API REST pour un site de notation de livres.",
        technologies: ["Node.js", "Express", "MongoDB", "JWT"],
        images: [
            "/projects/grimoire-1.jpg",
            "/projects/grimoire-2.jpg",
            "/projects/grimoire-3.jpg",
            "/projects/grimoire-4.jpg",
            "/projects/grimoire-5.jpg"
        ],
        context: "Conception du back-end d'une application de notation de livres.",
        features: [
            "Authentification sécurisée",
            "Création et modification des livres",
            "Système de notation",
            "Optimisation des images avec Sharp"
        ],
        github: "https://github.com/847-coder/Mon-Vieux-Grimoire"
    }
];

export default projects;