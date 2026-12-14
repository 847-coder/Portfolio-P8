import { useState } from "react";
import "./Carousel.scss";

const Carousel = ({ images = [], title }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const total = images.length;

    if (!total) return null;

    const navigate = (direction) => {
        setCurrentIndex(
            (previous) => (previous + direction + total) % total
        );
    };

    return (
        <div className="carousel">
            <img
                src={images[currentIndex]}
                alt={`${title} - aperçu ${currentIndex + 1}`}
            />

            {total > 1 && (
                <>
                    <button
                        type="button"
                        className="carousel_previous"
                        onClick={() => navigate(-1)}
                        aria-label="Image précédente"
                    >
                        ❮
                    </button>

                    <button
                        type="button"
                        className="carousel_next"
                        onClick={() => navigate(1)}
                        aria-label="Image suivante"
                    >
                        ❯
                    </button>

                    <div className="carousel_dots">
                        {images.map((image, index) => (
                            <button
                                type="button"
                                key={image}
                                className={index === currentIndex ? "active" : ""}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Afficher l'image ${index + 1}`}
                                aria-pressed={index === currentIndex}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Carousel;