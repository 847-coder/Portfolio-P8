import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.scss";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isSending) return;

        setIsSending(true);
        setStatus("");

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formData,
                {
                    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
                }
            );

            setStatus("Votre message a bien été envoyé !");

            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

        } catch (error) {
            console.error("Erreur EmailJS :", error);

            setStatus(
                "Une erreur est survenue. Veuillez réessayer."
            );

        } finally {
            setIsSending(false);
        }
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

                <button type="submit" disabled={isSending}>
                    {isSending
                        ? "Envoi en cours..."
                        : "Envoyer le message"}
                </button>

                <p role="status" aria-live="polite">
                    {status}
                </p>
            </form>
        </section>
    );
};

export default Contact;