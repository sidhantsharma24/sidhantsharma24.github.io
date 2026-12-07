import { useTranslation } from 'react-i18next'
import './DunderMifflin.css'
import './MalwareAnalysis.css'
import './DESSecurity.css'

import desEcb from '../../assets/projects/des-ecb.png'
import desAttackTree from '../../assets/projects/des-attack-tree.png'
import ImageLightbox from '../../components/ImageLightbox.jsx'
import mangler from '../../assets/projects/mangler.png'

function DESSecurity() {
    const { t } = useTranslation('caseStudies')

    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">{t('DESSecurity.t000')}</span>

                <h2>{t('DESSecurity.t001')}</h2>

                <p>{t('DESSecurity.t002')}</p>

                <p>{t('DESSecurity.t003')}</p>

                <div className="des-research-question">

                    <span>{t('DESSecurity.t004')}</span>

                    <h3>{t('DESSecurity.t005')}</h3>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('DESSecurity.t006')}</span>

                <h2>{t('DESSecurity.t007')}</h2>

                <p>{t('DESSecurity.t008')}</p>

                <div className="des-stats">

                    <div className="des-stat">
                        <strong>56</strong>
                        <span>{t('DESSecurity.t010')}</span>
                    </div>

                    <div className="des-stat">
                        <strong>64</strong>
                        <span>{t('DESSecurity.t012')}</span>
                    </div>

                    <div className="des-stat">
                        <strong>16</strong>
                        <span>{t('DESSecurity.t014')}</span>
                    </div>

                    <div className="des-stat">
                        <strong>48</strong>
                        <span>{t('DESSecurity.t016')}</span>
                    </div>

                </div>

                <div className="des-diagram">

                    <ImageLightbox
                        src={mangler}
                        alt={t('DESSecurity.a00')}
                        caption={t('DESSecurity.a01')}
                    />

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('DESSecurity.t017')}</span>

                <h2>{t('DESSecurity.t018')}</h2>

                <p>{t('DESSecurity.t019')}</p>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>{t('DESSecurity.t020')}</h4>
                        <p>{t('DESSecurity.t021')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('DESSecurity.t022')}</h4>
                        <p>{t('DESSecurity.t023')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('DESSecurity.t024')}</h4>
                        <p>{t('DESSecurity.t025')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('DESSecurity.t026')}</h4>
                        <p>{t('DESSecurity.t027')}</p>
                    </div>

                </div>
                <div className="ma-gallery">

                    <ImageLightbox
                        src={desEcb}
                        alt={t('DESSecurity.a02')}
                        caption={t('DESSecurity.a03')}
                    />

                    <ImageLightbox
                        src={desAttackTree}
                        alt={t('DESSecurity.a04')}
                        caption={t('DESSecurity.a05')}
                    />

                </div>
            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('DESSecurity.t028')}</span>

                <h2>{t('DESSecurity.t029')}</h2>

                <div className="dm-capabilities">

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            01
                        </span>

                        <div>
                            <h3>{t('DESSecurity.t031')}</h3>
                            <p>{t('DESSecurity.t032')}</p>
                        </div>

                    </div>

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            02
                        </span>

                        <div>
                            <h3>{t('DESSecurity.t034')}</h3>
                            <p>{t('DESSecurity.t035')}</p>
                        </div>

                    </div>

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            03
                        </span>

                        <div>
                            <h3>{t('DESSecurity.t037')}</h3>
                            <p>{t('DESSecurity.t038')}</p>
                        </div>

                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('DESSecurity.t039')}</span>

                <h2>{t('DESSecurity.t040')}</h2>

                <p>{t('DESSecurity.t041')}</p>

                <div className="dm-repository">

                    <span className="dm-repository-status">{t('DESSecurity.t042')}</span>

                    <h3>{t('DESSecurity.t043')}</h3>

                    <p>{t('DESSecurity.t044')}</p>

                    <a
                        className="ma-report-link"
                        href="https://github.com/sidhantsharma24/DES-security-evaluation"
                        target="_blank"
                        rel="noopener noreferrer"
                    >{t('DESSecurity.t045')}</a>

                </div>

            </section>

        </div>
    )
}

export default DESSecurity