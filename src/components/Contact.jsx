import './Contact.css'
import { useTranslation } from 'react-i18next'

function Contact() {

    const { t } = useTranslation()

    return (
        <section id="contact" className="contact">
            <div className="contact-container">

                <span className="section-label">
                    {t('contact.label')}
                </span>

                <h2>
                    {t('contact.title')}<span>.</span>
                </h2>

                <p>{t('contact.paragraph1')}</p>

                <p>{t('contact.paragraph2')}</p>

                <div className="contact-links">

                    <a
                        href="mailto:sidhant1541@gmail.com"
                        className="contact-button primary"
                    >
                        {t('contact.email')} ↗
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