import './Contact.css'

function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="contact-container">

                <span className="section-label">
                    04 / Contact
                </span>

                <h2>Let's connect<span>.</span></h2>

                <p>
                    I'm open to opportunities in cybersecurity,
                    IT infrastructure and systems administration.
                </p>

                <p>
                    Whether you'd like to discuss a professional
                    opportunity or a technical project, feel free
                    to reach out.
                </p>

                <div className="contact-links">

                    <a
                        href="mailto:sidhant1541@gmail.com"
                        className="contact-button primary"
                    >
                        Email Me ↗
                    </a>

                    <a
                        href="https://www.linkedin.com/in/sidhantsharma24"
                        className="contact-button"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        LinkedIn ↗
                    </a>

                    <a
                        href="https://github.com/sidhantsharma24"
                        className="contact-button"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub ↗
                    </a>

                </div>
            </div>
        </section>
    )
}

export default Contact