import useProjects from '../hooks/useProjects.js'
import { useTranslation } from 'react-i18next'
import ProjectCard from '../components/ProjectCard.jsx'
import './ProjectsPage.css'

function ProjectsPage() {

    const { t } = useTranslation('projects')
    const projects = useProjects()

    return (
        <section className="projects-page">

            <div className="projects-page-container">

                <div className="projects-page-header">

                    <span className="projects-page-eyebrow">
                        {t('catalogue.eyebrow')}
                    </span>

                    <h1>
                        {t('catalogue.title')}<span>.</span>
                    </h1>

                    <p>
                        {t('catalogue.description')}
                    </p>

                </div>

                <div className="projects-page-grid">

                    {projects.map(project => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            flagship={project.id === 'dunder-mifflin'}
                        />
                    ))}

                </div>

            </div>

        </section>
    )
}

export default ProjectsPage