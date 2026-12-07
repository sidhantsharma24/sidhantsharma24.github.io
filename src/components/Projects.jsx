import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ProjectCarousel from './ProjectCarousel.jsx'
import './Projects.css'

function Projects() {

    const { t } = useTranslation('projects')

    return (
        <section id="projects" className="projects">
            <div className="projects-container">

                <div className="section-heading">

                    <span className="section-label">
                        {t('featured.label')}
                    </span>

                    <h2>{t('featured.title')}</h2>

                </div>

                <ProjectCarousel />

                <div className="projects-footer">

                    <Link
                        to="/projects"
                        className="view-all-projects"
                    >
                        {t('featured.viewAll')} <span>→</span>
                    </Link>

                </div>

            </div>
        </section>
    )
}

export default Projects