import { useTranslation } from 'react-i18next'
import './DunderMifflin.css'
import './MalwareAnalysis.css'
import './Pmanage.css'

 

function Pmanage() {
    const { t } = useTranslation('caseStudies')

    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">{t('Pmanage.t000')}</span>

                <h2>{t('Pmanage.t001')}</h2>

                <p>{t('Pmanage.t002')}</p>

                <p>{t('Pmanage.t003')}</p>

                <div className="pm-status">
                    <span className="pm-status-dot" />{t('Pmanage.t004')}</div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('Pmanage.t005')}</span>

                <h2>{t('Pmanage.t006')}</h2>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>{t('Pmanage.t007')}</h4>
                        <p>{t('Pmanage.t008')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('Pmanage.t009')}</h4>
                        <p>{t('Pmanage.t010')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('Pmanage.t011')}</h4>
                        <p>{t('Pmanage.t012')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('Pmanage.t013')}</h4>
                        <p>{t('Pmanage.t014')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('Pmanage.t015')}</h4>
                        <p>{t('Pmanage.t016')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('Pmanage.t017')}</h4>
                        <p>{t('Pmanage.t018')}</p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('Pmanage.t019')}</span>

                <h2>{t('Pmanage.t020')}</h2>

                <p>{t('Pmanage.t021')}</p>

                <div className="pm-architecture">

                    <div className="pm-architecture-node">
                        vault_init()
                    </div>

                    <span className="pm-architecture-arrow">↓</span>

                    <div className="pm-architecture-node">
                        vault_load()
                    </div>

                    <span className="pm-architecture-arrow">↓</span>

                    <div className="pm-architecture-node">
                        vault_add() / vault_read()
                    </div>

                    <span className="pm-architecture-arrow">↓</span>

                    <div className="pm-architecture-node">
                        vault_save()
                    </div>

                    <span className="pm-architecture-arrow">↓</span>

                    <div className="pm-architecture-node">
                        vault_free()
                    </div>

                </div>

                <p>{t('Pmanage.t031')}</p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('Pmanage.t032')}</span>

                <h2>{t('Pmanage.t033')}</h2>

                <div className="pm-roadmap">

                    <div className="pm-roadmap-item">
                        <span>{t('Pmanage.t034')}</span>
                        <h3>{t('Pmanage.t035')}</h3>
                        <p>{t('Pmanage.t036')}</p>
                    </div>

                    <div className="pm-roadmap-item">
                        <span>{t('Pmanage.t037')}</span>
                        <h3>{t('Pmanage.t038')}</h3>
                        <p>{t('Pmanage.t039')}</p>
                    </div>

                    <div className="pm-roadmap-item">
                        <span>{t('Pmanage.t040')}</span>
                        <h3>{t('Pmanage.t041')}</h3>
                        <p>{t('Pmanage.t042')}</p>
                    </div>

                    <div className="pm-roadmap-item">
                        <span>{t('Pmanage.t043')}</span>
                        <h3>{t('Pmanage.t044')}</h3>
                        <p>{t('Pmanage.t045')}</p>
                    </div>

                </div>

                <p className="pm-disclaimer">{t('Pmanage.t046')}</p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('Pmanage.t047')}</span>

                <h2>{t('Pmanage.t048')}</h2>

                <div className="dm-repository">

                    <span className="dm-repository-status">{t('Pmanage.t049')}</span>

                    <h3>Pmanage</h3>

                    <p>{t('Pmanage.t051')}</p>

                    <a
                        className="ma-report-link"
                        href="https://github.com/sidhantsharma24/Pmanage"
                        target="_blank"
                        rel="noopener noreferrer"
                    >{t('Pmanage.t052')}</a>

                </div>

            </section>

        </div>
    )
}

export default Pmanage