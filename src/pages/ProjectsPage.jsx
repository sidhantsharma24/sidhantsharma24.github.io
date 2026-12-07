import projects from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'
import './ProjectsPage.css'

function ProjectsPage() {

    return (
        <section className="projects-page">

            <div className="projects-page-container">

                <div className="projects-page-header">

                    <span className="projects-page-eyebrow">
                        PORTFOLIO
                    </span>

                    <h1>
                        Projects<span>.</span>
                    </h1>

                    <p>
                        A collection of hands-on projects exploring
                        cybersecurity, enterprise infrastructure,
                        systems programming and cryptography.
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