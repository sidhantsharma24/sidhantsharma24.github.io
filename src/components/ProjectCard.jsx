import { Link } from 'react-router-dom'
import './ProjectCard.css'

function ProjectCard({ project, flagship = false }) {

    return (
        <Link
            to={project.path}
            className={`project-card${flagship ? ' flagship' : ''}`}
        >

            <div className="project-card-cover">

                {project.cover ? (
                    <img
                        src={project.cover}
                        alt=""
                        loading="lazy"
                    />
                ) : (
                    <div className="project-card-placeholder">
                        {project.title}
                    </div>
                )}

                <span className="project-card-status">
                    {project.status}
                </span>

            </div>

            <div className="project-card-content">

                <span className="project-card-category">
                    {project.category}
                    {project.year && ` · ${project.year}`}
                </span>

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="project-card-technologies">
                    {project.technologies.map(technology => (
                        <span key={technology}>
                            {technology}
                        </span>
                    ))}
                </div>

                <div className="project-card-bottom">

                    <span className="project-card-type">
                        {project.type}
                    </span>

                    <span className="project-card-arrow">
                        ↗
                    </span>

                </div>

            </div>

        </Link>
    )
}

export default ProjectCard