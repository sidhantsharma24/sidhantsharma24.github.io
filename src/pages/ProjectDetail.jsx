import { useParams, Link } from 'react-router-dom'
import useProjects from '../hooks/useProjects.js'
import { useTranslation } from 'react-i18next'
import DunderMifflin from './projects/DunderMifflin.jsx'
import MalwareAnalysis from './projects/MalwareAnalysis.jsx'
import DESSecurity from './projects/DESSecurity.jsx'
import IoTFirmware from './projects/IoTFirmware.jsx'
import Pmanage from './projects/Pmanage.jsx'
import RSA from './projects/RSA.jsx'

import './ProjectDetail.css'

function ProjectDetail() {

    const { t } = useTranslation('projects')
    const projects = useProjects()

    const { projectId } = useParams()

    const project = projects.find(
        project => project.id === projectId
    )

    if (!project) {
        return (
            <section className="project-detail">
                <div className="project-detail-container">
                    <h1>Project not found.</h1>

                    <Link to="/projects">
                        ← Back to Projects
                    </Link>
                </div>
            </section>
        )
    }

    return (
        <section className="project-detail">

            <div className="project-detail-container">

                <Link
                    to="/projects"
                    className="project-back-link"
                >
                    ← All Projects
                </Link>

                <header className="project-detail-header">

                    <span className="project-detail-category">
                        {project.category}
                        {project.year && ` · ${project.year}`}
                    </span>

                    <h1>{project.title}<span>.</span></h1>

                    <p>{project.description}</p>

                </header>

                {project.cover && (
                    <div className="project-detail-cover">
                        <img
                            src={project.cover}
                            alt={`${project.title} cover`}
                        />
                    </div>
                )}
            <div className="project-detail-meta">

    <div className="project-meta-item">
        <span className="project-meta-label">
            Project Type
        </span>

        <span className="project-meta-value">
            {project.type}
        </span>
    </div>

    <div className="project-meta-item">
        <span className="project-meta-label">
            Status
        </span>

        <span className="project-meta-value">
            {project.status}
        </span>
    </div>

    {project.year && (
        <div className="project-meta-item">
            <span className="project-meta-label">
                Year
            </span>

            <span className="project-meta-value">
                {project.year}
            </span>
        </div>
    )}

                <div className="project-meta-technologies">

                        <span className="project-meta-label">
                            Technologies
                        </span>

                        <div className="project-meta-tags">

                            {project.technologies.map(technology => (
                                <span key={technology}>
                                    {technology}
                                </span>
                            ))}

                        </div>

                    </div>

                </div>

                {project.id === 'dunder-mifflin' && (
                        <DunderMifflin />
                    )}
                
                {project.id === 'malware-analysis' && (
                    <MalwareAnalysis />
                )}
                {project.id === 'des-security' && (
                    <DESSecurity />
                )}
                {project.id === 'iot-firmware' && (
                    <IoTFirmware />
                )}
                {project.id === 'pmanage' && (
                    <Pmanage />
                )}
                {project.id === 'rsa-key-generator' && (
                    <RSA />
                )}
            </div>

        </section>
    )
}

export default ProjectDetail