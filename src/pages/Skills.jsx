import useSkills from '../hooks/useSkills.js'
import { useTranslation } from 'react-i18next'
import './Skills.css'

function Skills() {

    const { t } = useTranslation()

    const skills = useSkills()

    return (
        <main className="skills-page">

            <div className="skills-page-container">

                <header className="skills-page-header">

                    <h1>
                        {t('skills.title')}<span>.</span>
                    </h1>

                    <p>
                        {t('skills.description')}
                    </p>

                </header>

                <div className="skills-grid">

                    {skills.map((category, index) => (

                        <article
                            className="skill-card"
                            key={category.id}
                        >

                            <span className="skill-number">
                                / {String(index + 1).padStart(2, '0')}
                            </span>

                            <h2>{category.title}</h2>

                            <p>{category.description}</p>

                            <div className="skill-technologies">

                                {category.technologies.map((technology) => (

                                    <span
                                        className="skill-tag"
                                        key={technology}
                                    >
                                        {technology}
                                    </span>

                                ))}

                            </div>

                        </article>

                    ))}

                </div>

            </div>

        </main>
    )
}

export default Skills