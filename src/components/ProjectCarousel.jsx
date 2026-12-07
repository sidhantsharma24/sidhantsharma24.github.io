import { useState } from 'react'
import useProjects from '../hooks/useProjects.js'
import { useTranslation } from 'react-i18next'
import './ProjectCarousel.css'
import { Link } from 'react-router-dom'



function ProjectCarousel() {

    const { t } = useTranslation('projects')

    const projects = useProjects()

    const featuredProjects = projects.filter(
        project => project.featured
    )

    const [activeIndex, setActiveIndex] = useState(0)
    const [isPaused, setIsPaused] = useState(false)
    const activeProject = featuredProjects[activeIndex]

    function nextSlide() {
        setActiveIndex((previous) =>
            (previous + 1) % featuredProjects.length
        )
    }

    function previousSlide() {
        setActiveIndex((previous) =>
            (previous - 1 + featuredProjects.length) % featuredProjects.length
        )
    }

    
    return (
        <div className="project-carousel" >
            
            <Link
                to={activeProject.path}
                key={activeProject.id}
                className="carousel-slide"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                style={{
                    backgroundImage: activeProject.cover
                        ? `url("${activeProject.cover}")`
                        : 'none'
                }}
            >
                <div className="carousel-overlay">

                    <div className="carousel-content">

                        <span className="carousel-category">
                            {activeProject.category} · {activeProject.year}
                        </span>

                        <h3 className="carousel-headline">
                            {activeProject.headline}
                        </h3>

                        <p className="carousel-description">
                            {activeProject.description}
                        </p>

                        <span className="carousel-link">
                            {t('featured.explore')} →
                        </span>

                    </div>

                </div>
            </Link>

            <div className="carousel-controls">
                
                 <button
                    type="button"
                    onClick={previousSlide}
                    aria-label={t('featured.previous')}
                 >
                    ←
    </button>

                <span className="carousel-counter">
                    {String(activeIndex + 1).padStart(2, '0')}
                    {' / '}
                    {String(featuredProjects.length).padStart(2, '0')}
                </span>

                <button
                    type="button"
                    onClick={nextSlide}
                    aria-label={t('featured.next')}
                >
                    →
                </button>

            </div>

            <div className="carousel-tabs">
                {featuredProjects.map((project, index) => (
                    <button
                        type="button"
                        key={project.id}
                        className={index === activeIndex ? 'active' : ''}
                        aria-pressed={index === activeIndex}
                        onClick={() => setActiveIndex(index)}
                    >
                        <span className="tab-track">
                            {index === activeIndex && (
                                <span
                                    className="tab-progress"
                                    onAnimationEnd={nextSlide}
                                    style={{
                                        animationPlayState: isPaused
                                            ? 'paused'
                                            : 'running'
                                    }}
                                />
                            )}
                        </span>

                        {project.title}
                    </button>
                ))}
            </div>

        </div>
    )
}

export default ProjectCarousel