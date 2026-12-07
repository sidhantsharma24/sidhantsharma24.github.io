import skills from '../data/skills.js'
import './Skills.css'

function Skills() {
    return (
        <main className="skills-page">

            <div className="skills-page-container">

                <header className="skills-page-header">

                    <h1>
                        Skills<span>.</span>
                    </h1>

                    <p>
                        Technical skills developed through academic research,
                        hands-on projects and independent experimentation.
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