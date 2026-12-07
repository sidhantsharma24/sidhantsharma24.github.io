import './ProjectCard.css'

function ProjectCard({ project }) {
    return (
        <article className={`project-card ${project.featured ? 'featured' : ''}`}>

            <div className="project-header">
                <span className="project-category">
                    {project.category}
                </span>

                <span className="project-year">
                    {project.year}
                </span>
            </div>

            {project.featured && (
                <span className="featured-badge">
                    Featured Project
                </span>
            )}

            <h3 className="project-title">
                {project.title}
            </h3>

            <p className="project-description">
                {project.description}
            </p>

            <div className="project-technologies">
                {project.technologies.map((technology) => (
                    <span key={technology} className="technology-tag">
                        {technology}
                    </span>
                ))}
            </div>

        </article>
    )
}

export default ProjectCard