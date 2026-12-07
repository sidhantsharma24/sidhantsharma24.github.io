import { useTranslation } from 'react-i18next'
import './DunderMifflin.css'
import networkArchitecture from '../../assets/projects/dm-arch.png'
import emailArchitecture from '../../assets/projects/email-arch.png'
import securityArchitecture from '../../assets/projects/security-arch.png'
import hybridArchitecture from '../../assets/projects/hybrid.png'
import scottInbox from '../../assets/projects/scott-inbox.png'
import darrylInbox from '../../assets/projects/darryl-inbox.png'
import reconnaissanceDetection from '../../assets/projects/reconn-detection.png'
import ImageLightbox from '../../components/ImageLightbox.jsx'
import michaelLogin from '../../assets/projects/michael-login.webm'

function DunderMifflin() {
    const { t } = useTranslation('caseStudies')

    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">{t('DunderMifflin.t000')}</span>

                <h2>{t('DunderMifflin.t001')}</h2>

                <p>{t('DunderMifflin.t002')}</p>

                <p>{t('DunderMifflin.t003')}</p>

                <p>{t('DunderMifflin.t004')}</p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('DunderMifflin.t005')}</span>

                <h2>{t('DunderMifflin.t006')}</h2>

                <p>{t('DunderMifflin.t007')}</p>

                <p>{t('DunderMifflin.t008')}</p>

                <figure className="dm-figure">

                    <img
                        src={networkArchitecture}
                        alt={t('DunderMifflin.a00')}
                        loading="lazy"
                    />

                    <figcaption>{t('DunderMifflin.t009')}</figcaption>

                </figure>

                <h3>{t('DunderMifflin.t010')}</h3>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>{t('DunderMifflin.t011')}</h4>
                        <p>{t('DunderMifflin.t012')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('DunderMifflin.t013')}</h4>
                        <p>{t('DunderMifflin.t014')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('DunderMifflin.t015')}</h4>
                        <p>{t('DunderMifflin.t016')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('DunderMifflin.t017')}</h4>
                        <p>{t('DunderMifflin.t018')}</p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('DunderMifflin.t019')}</span>

                <h2>{t('DunderMifflin.t020')}</h2>

                <p>{t('DunderMifflin.t021')}</p>

                <p>{t('DunderMifflin.t022')}</p>

                <div className="dm-domain-banner">
                    <span>{t('DunderMifflin.t023')}</span>
                    <code>ad.dundermifflin.test</code>
                </div>

                <div className="dm-capabilities">

                    <div className="dm-capability">
                        <span className="dm-capability-number">01</span>

                        <div>
                            <h3>{t('DunderMifflin.t026')}</h3>
                            <p>{t('DunderMifflin.t027')}</p>
                        </div>
                    </div>

                    <div className="dm-capability">
                        <span className="dm-capability-number">02</span>

                        <div>
                            <h3>{t('DunderMifflin.t029')}</h3>
                            <p>{t('DunderMifflin.t030')}</p>
                        </div>
                    </div>

                    <div className="dm-capability">
                        <span className="dm-capability-number">03</span>

                        <div>
                            <h3>{t('DunderMifflin.t032')}</h3>
                            <p>{t('DunderMifflin.t033')}</p>
                        </div>
                    </div>

                    <div className="dm-capability">
                        <span className="dm-capability-number">04</span>

                        <div>
                            <h3>{t('DunderMifflin.t035')}</h3>
                            <p>{t('DunderMifflin.t036')}</p>
                        </div>
                    </div>

                </div>

            </section>
            <section className="dm-section">

                <span className="dm-section-label">{t('DunderMifflin.t037')}</span>

                <h2>{t('DunderMifflin.t038')}</h2>

                <p>{t('DunderMifflin.t039')}</p>

                <p>{t('DunderMifflin.t040')}</p>

                <div className="dm-domain-banner">
                    <span>{t('DunderMifflin.t041')}</span>
                    <code>@dundermifflin.test</code>
                </div>

                <figure className="dm-figure">

                    <img
                        src={emailArchitecture}
                        alt={t('DunderMifflin.a01')}
                        loading="lazy"
                    />

                    <figcaption>{t('DunderMifflin.t043')}</figcaption>

                </figure>

                <h3>{t('DunderMifflin.t044')}</h3>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>Postfix</h4>
                        <p>{t('DunderMifflin.t046')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>Dovecot</h4>
                        <p>{t('DunderMifflin.t048')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('DunderMifflin.t049')}</h4>
                        <p>{t('DunderMifflin.t050')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>Mozilla Thunderbird</h4>
                        <p>{t('DunderMifflin.t052')}</p>
                    </div>

                </div>

                <div className="dm-scenario">

                    <span className="dm-scenario-label">{t('DunderMifflin.t053')}</span>

                    <h3>{t('DunderMifflin.t054')}</h3>

                    <p>{t('DunderMifflin.t055')}</p>

                    <p>{t('DunderMifflin.t056')}</p>

                    <div className="dm-mail-flow">

                        <code>mscott@dundermifflin.test</code>

                        <span>↓</span>

                        <code>packaging@dundermifflin.test</code>

                        <span>↓</span>

                        <div className="dm-mail-recipients">
                            <code>Darryl</code>
                            <code>Roy</code>
                            <code>Madge</code>
                        </div>

                    </div>

                    <div className="dm-media-grid">

                        <ImageLightbox
                            src={scottInbox}
                            alt={t('DunderMifflin.a02')}
                            caption={t('DunderMifflin.a03')}
                        />

                        <ImageLightbox
                            src={darrylInbox}
                            alt={t('DunderMifflin.a04')}
                            caption={t('DunderMifflin.a05')}
                        />

                    </div>

                    <p className="dm-caption">{t('DunderMifflin.t064')}</p>

                </div>

            </section>

            <section className="dm-section">

    <span className="dm-section-label">{t('DunderMifflin.t065')}</span>

    <h2>{t('DunderMifflin.t066')}</h2>

    <p>{t('DunderMifflin.t067')}</p>

    <p>{t('DunderMifflin.t068')}</p>
    <figure className="dm-figure">

        <img
            src={securityArchitecture}
            alt={t('DunderMifflin.a06')}
            loading="lazy"
        />

        <figcaption>{t('DunderMifflin.t069')}</figcaption>

    </figure>
    <div className="dm-feature-grid">

        <div className="dm-feature">
            <h4>{t('DunderMifflin.t070')}</h4>
            <p>{t('DunderMifflin.t071')}</p>
        </div>

        <div className="dm-feature">
            <h4>{t('DunderMifflin.t072')}</h4>
            <p>{t('DunderMifflin.t073')}</p>
        </div>

        <div className="dm-feature">
            <h4>{t('DunderMifflin.t074')}</h4>
            <p>{t('DunderMifflin.t075')}</p>
        </div>

        <div className="dm-feature">
            <h4>{t('DunderMifflin.t076')}</h4>
            <p>{t('DunderMifflin.t077')}</p>
        </div>

    </div>

    <div className="dm-scenario">

        <span className="dm-scenario-label">{t('DunderMifflin.t078')}</span>

        <h3>{t('DunderMifflin.t079')}</h3>

        <p>{t('DunderMifflin.t080')}</p>

        <p>{t('DunderMifflin.t081')}</p>

        <div className="dm-detection-flow">

            <div className="dm-detection-stage">
                <span>{t('DunderMifflin.t082')}</span>
                <h4>{t('DunderMifflin.t083')}</h4>
                <p>{t('DunderMifflin.t084')}</p>
            </div>

            <span className="dm-flow-arrow">↓</span>

            <div className="dm-detection-stage">
                <span>{t('DunderMifflin.t086')}</span>
                <h4>Microsoft Sysmon</h4>
                <p>{t('DunderMifflin.t088')}</p>
            </div>

            <span className="dm-flow-arrow">↓</span>

            <div className="dm-detection-stage">
                <span>{t('DunderMifflin.t090')}</span>
                <h4>{t('DunderMifflin.t091')}</h4>
                <p>{t('DunderMifflin.t092')}</p>
            </div>

            <span className="dm-flow-arrow">↓</span>

            <div className="dm-detection-stage dm-detection-alert">
                <span>{t('DunderMifflin.t094')}</span>
                <h4>{t('DunderMifflin.t095')}</h4>
                <p>{t('DunderMifflin.t096')}</p>
            </div>

        </div>

        <div className="dm-detection-metrics">

            <div>
                <strong>4</strong>
                <span>{t('DunderMifflin.t098')}</span>
            </div>

            <div>
                <strong>60s</strong>
                <span>{t('DunderMifflin.t100')}</span>
            </div>

            <div>
                <strong>8</strong>
                <span>{t('DunderMifflin.t102')}</span>
            </div>

        </div>

        <figure className="dm-figure">

            <img
                src={reconnaissanceDetection}
                alt={t('DunderMifflin.a07')}
                loading="lazy"
            />

        </figure>

        <p className="dm-caption">{t('DunderMifflin.t103')}</p>

    </div>

</section>

        <section className="dm-section">

    <span className="dm-section-label">{t('DunderMifflin.t104')}</span>

    <h2>{t('DunderMifflin.t105')}</h2>

    <p>{t('DunderMifflin.t106')}</p>

    <p>{t('DunderMifflin.t107')}</p>

    <p>{t('DunderMifflin.t108')}</p>

    <ImageLightbox
        src={hybridArchitecture}
        alt={t('DunderMifflin.a08')}
        caption={t('DunderMifflin.a09')}
    />

    <h3>{t('DunderMifflin.t109')}</h3>

    <div className="dm-feature-grid">

        <div className="dm-feature">
            <h4>Microsoft Entra ID</h4>
            <p>{t('DunderMifflin.t111')}</p>
        </div>

        <div className="dm-feature">
            <h4>{t('DunderMifflin.t112')}</h4>
            <p>{t('DunderMifflin.t113')}</p>
        </div>

        <div className="dm-feature">
            <h4>{t('DunderMifflin.t114')}</h4>
            <p>{t('DunderMifflin.t115')}</p>
        </div>

        <div className="dm-feature">
            <h4>{t('DunderMifflin.t116')}</h4>
            <p>{t('DunderMifflin.t117')}</p>
        </div>

    </div>

    <h3>{t('DunderMifflin.t118')}</h3>

    <div className="dm-identity-grid">

        <div className="dm-identity-item">
            <span>{t('DunderMifflin.t119')}</span>
            <code>ad.dundermifflin.test</code>
        </div>

        <div className="dm-identity-item">
            <span>{t('DunderMifflin.t121')}</span>
            <code>dundermifflin2.onmicrosoft.com</code>
        </div>

        <div className="dm-identity-item">
            <span>{t('DunderMifflin.t123')}</span>
            <code>dundermifflin.test</code>
        </div>

    </div>

    <div className="dm-scenario">

        <span className="dm-scenario-label">{t('DunderMifflin.t125')}</span>

        <h3>{t('DunderMifflin.t126')}</h3>

        <p>{t('DunderMifflin.t127')}</p>

        <p>{t('DunderMifflin.t128')}</p>

        <figure className="dm-figure">

            <video
                controls
                preload="none"
                playsInline
            >
                <source
                    src={michaelLogin}
                    type="video/webm"
                />{t('DunderMifflin.t129')}</video>

            <figcaption>{t('DunderMifflin.t130')}</figcaption>

        </figure>

        <p className="dm-caption">{t('DunderMifflin.t131')}</p>

    </div>

</section>

<section className="dm-section dm-documentation">

    <span className="dm-section-label">{t('DunderMifflin.t132')}</span>

    <h2>{t('DunderMifflin.t133')}</h2>

    <p>{t('DunderMifflin.t134')}</p>

    <div className="dm-repository">

        <span className="dm-repository-status">{t('DunderMifflin.t135')}</span>

        <h3>dunder-mifflin-enterprise-lab</h3>

        <p>{t('DunderMifflin.t137')}</p>

        <span className="dm-repository-pending">{t('DunderMifflin.t138')}</span>

    </div>

</section>

        </div>
    )
}

export default DunderMifflin