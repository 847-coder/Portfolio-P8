import { useState } from "react";
import "./Contact.scss";

const Contact = ({ email }) => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const subject = encodeURIComponent(
            formData.subject
        );

        const body = encodeURIComponent(
            `Nom : ${formData.name}\n` +
            `Email : ${formData.email}\n\n` +
            formData.message
        );

        window.location.href =
            `mailto:${email}?subject=${subject}&body=${body}`;
    };

    return (
        <section className="contact" id="contact">
            <h2>Contactez-moi</h2>

            <p>
                Vous avez un projet ou souhaitez échanger ?
                N'hésitez pas à me contacter.
            </p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="contact-name">
                    Nom
                </label>

                <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="contact-email">
                    Adresse email
                </label>

                <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="contact-subject">
                    Sujet
                </label>

                <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="contact-message">
                    Message
                </label>

                <textarea
                    id="contact-message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Ouvrir ma messagerie
                </button>
            </form>
        </section>
    );
};

export default Contact;