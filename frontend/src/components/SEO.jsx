import { useEffect } from "react";

const SEO = ({ title, description, noIndex = false }) => {
    useEffect(() => {
        document.title = title;

        const metaDescription = document.querySelector(
            'meta[name="description"]'
        );

        if (metaDescription) {
            metaDescription.setAttribute("content", description);
        }

        const metaRobots = document.querySelector(
            'meta[name="robots"]'
        );

        if (metaRobots) {
            metaRobots.setAttribute(
                "content",
                noIndex ? "noindex, nofollow" : "index, follow"
            );
        }
    }, [title, description, noIndex]);

    return null;
};

export default SEO;