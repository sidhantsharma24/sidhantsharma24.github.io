import { Link } from 'react-router-dom'
import ProjectCarousel from './ProjectCarousel.jsx'
import './Projects.css'

function Projects() {
    return (
        <section id="projects" className="projects">
            <div className="projects-container">

                <div className="section-heading">
                    <span className="section-label">
                        02 / Projects
                    </span>

                    <h2>Featured Projects</h2>
                </div>

                <ProjectCarousel />

                <div className="projects-footer">
                    <Link
                        to="/projects"
                        className="view-all-projects"
                    >
                        View All Projects <span>→</span>
                    </Link>
                </div>

            </div>
        </section>
    )
}

export default Projects