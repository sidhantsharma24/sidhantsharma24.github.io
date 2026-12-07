import './Hero.css'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Hero() {

    const { t } = useTranslation()

    return (
        <section id="home" className="hero">
            <div className="hero-container">

                <span className="hero-greeting">
                    {t('hero.greeting')}
                </span>

                <h1 className="hero-name">
                    Sidhant Sharma<span>.</span>
                </h1>

                <h2 className="hero-title">
                    {t('hero.title')}
                </h2>

                <p className="hero-description">
                    {t('hero.description')}
                </p>

                <div className="hero-buttons">
                    <Link to="/projects" className="btn btn-primary">
                        {t('hero.viewProjects')}
                    </Link>

                    <Link to="/#contact" className="btn btn-secondary">
                        {t('hero.contactMe')}
                    </Link>
                </div>

                <div className="hero-location">
                    {t('hero.location')}
                </div>

            </div>
        </section>
    )
}

export default Hero