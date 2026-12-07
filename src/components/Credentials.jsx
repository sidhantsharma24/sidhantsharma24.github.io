import useCredentials from '../hooks/useCredentials.js'
import './Credentials.css'
import { useTranslation } from 'react-i18next'

function Credentials() {

    const { t } = useTranslation()

    const { education, certifications } = useCredentials()
    return (
        <section id="credentials" className="credentials">

            <div className="credentials-container">

                <div className="section-heading">
                    <span className="section-label">
                        {t('credentials.label')}
                    </span>

                    <h2>{t('credentials.title')}</h2>
                </div>

                <div className="credentials-grid">

                    {/* Education */}

                    <div className="education-column">

                        <h3 className="credentials-subheading">
                            {t('credentials.education')}
                        </h3>

                        <div className="education-timeline">

                            {education.map((item) => (
                                <article
                                    className="education-item"
                                    key={item.id}
                                >

                                    <span className="timeline-dot" />

                                    <span className="education-period">
                                        {item.period}
                                    </span>

                                    {item.logo && (
                                        <img
                                            className={`university-logo university-logo--${item.id}`}
                                            src={item.logo}
                                            alt={t('credentials.logo', {
                                                institution: item.institution
                                            })}
                                        />
                                    )}

                                    <h4>{item.degree}</h4>

                                    <p className="education-field">
                                        {item.field}
                                    </p>

                                    <p className="education-institution">
                                        {item.institution}
                                    </p>

                                    <p className="education-location">
                                        {item.location}
                                    </p>

                                </article>
                            ))}

                        </div>

                    </div>

                    {/* Certifications */}

                    <div className="certifications-column">

                        <h3 className="credentials-subheading">
                            {t('credentials.certifications')}
                        </h3>

                        <div className="certifications-list">

                            {certifications.map((certification) => (
                                <article
                                    className="certification-card"
                                    key={certification.id}
                                >

                                    {certification.badge && (
                                        <img
                                            className="certification-badge"
                                            src={certification.badge}
                                            alt={t('credentials.badge', {
                                                name: certification.name
                                            })}
                                        />
                                    )}

                                    <span className="certification-issuer">
                                        {certification.issuer}
                                    </span>

                                    <h4>{certification.name}</h4>

                                    <p className="certification-exam">
                                        {certification.exam}
                                    </p>

                                    <p className="certification-date">
                                        {t('credentials.issuedDate', {
                                            date: certification.issued
                                        })}
                                    </p>

                                    {certification.credentialUrl && (
                                        <a
                                            className="credential-link"
                                            href={certification.credentialUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {t('credentials.verify')} ↗
                                        </a>
                                    )}

                                </article>
                            ))}

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Credentials