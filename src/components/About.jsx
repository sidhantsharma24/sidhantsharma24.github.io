import './About.css'
import { useTranslation } from 'react-i18next'

function About() {

    const { t } = useTranslation()

    return (
        <section id="about" className="about">
            <div className="about-container">

                <div className="section-heading">
                    <span className="section-label">
                        {t('about.label')}
                    </span>

                    <h2>{t('about.title')}</h2>
                </div>

                <div className="about-grid">

                    <div className="about-text">

                        <p>{t('about.paragraph1')}</p>

                        <p>{t('about.paragraph2')}</p>

                        <p>{t('about.paragraph3')}</p>

                        <p>{t('about.paragraph4')}</p>

                    </div>

                    <div className="about-details">

                        <div className="detail-item">
                            <span className="detail-label">
                                {t('about.education')}
                            </span>

                            <h3>{t('about.degree')}</h3>

                            <p>{t('about.university')}</p>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                {t('about.certification')}
                            </span>

                            <h3>CompTIA Security+</h3>

                            <p>SY0-701 · 2026</p>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                {t('about.location')}
                            </span>

                            <h3>Montréal, Québec</h3>

                            <p>Canada</p>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">
                                {t('about.languages')}
                            </span>

                            <h3>{t('about.primaryLanguages')}</h3>

                            <p>{t('about.otherLanguages')}</p>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    )
}

export default About