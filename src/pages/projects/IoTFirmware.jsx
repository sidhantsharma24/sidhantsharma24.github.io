import { useTranslation } from 'react-i18next'
import './DunderMifflin.css'
import './IoTFirmware.css'
import './MalwareAnalysis.css'

function IoTFirmware() {
    const { t } = useTranslation('caseStudies')

    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">{t('IoTFirmware.t000')}</span>

                <h2>{t('IoTFirmware.t001')}</h2>

                <p>{t('IoTFirmware.t002')}</p>

                <p>{t('IoTFirmware.t003')}</p>

                <div className="iot-target">

                    <span className="iot-target-label">{t('IoTFirmware.t004')}</span>

                    <h3>TP-Link TL-WR1042ND v1</h3>

                    <div className="iot-target-details">

                        <div>
                            <span>{t('IoTFirmware.t006')}</span>
                            <strong>{t('IoTFirmware.t007')}</strong>
                        </div>

                        <div>
                            <span>{t('IoTFirmware.t008')}</span>
                            <strong>130923</strong>
                        </div>

                        <div>
                            <span>{t('IoTFirmware.t010')}</span>
                            <strong>Linux</strong>
                        </div>

                        <div>
                            <span>{t('IoTFirmware.t012')}</span>
                            <strong>EMBA</strong>
                        </div>

                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('IoTFirmware.t014')}</span>

                <h2>{t('IoTFirmware.t015')}</h2>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>{t('IoTFirmware.t016')}</h4>
                        <p>{t('IoTFirmware.t017')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('IoTFirmware.t018')}</h4>
                        <p>{t('IoTFirmware.t019')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('IoTFirmware.t020')}</h4>
                        <p>{t('IoTFirmware.t021')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('IoTFirmware.t022')}</h4>
                        <p>{t('IoTFirmware.t023')}</p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('IoTFirmware.t024')}</span>

                <h2>{t('IoTFirmware.t025')}</h2>

                <div className="iot-stats">

                    <div className="iot-stat">
                        <strong>53</strong>
                        <span>{t('IoTFirmware.t027')}</span>
                    </div>

                    <div className="iot-stat">
                        <strong>15</strong>
                        <span>{t('IoTFirmware.t029')}</span>
                    </div>

                    <div className="iot-stat">
                        <strong>4</strong>
                        <span>{t('IoTFirmware.t031')}</span>
                    </div>

                </div>

                <div className="dm-capabilities">

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            01
                        </span>

                        <div>
                            <h3>{t('IoTFirmware.t033')}</h3>
                            <p>{t('IoTFirmware.t034')}</p>
                        </div>

                    </div>

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            02
                        </span>

                        <div>
                            <h3>{t('IoTFirmware.t036')}</h3>
                            <p>{t('IoTFirmware.t037')}</p>
                        </div>

                    </div>

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            03
                        </span>

                        <div>
                            <h3>{t('IoTFirmware.t039')}</h3>
                            <p>{t('IoTFirmware.t040')}</p>
                        </div>

                    </div>

                </div>

                <p className="iot-findings-note">{t('IoTFirmware.t041')}</p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('IoTFirmware.t042')}</span>

                <h2>{t('IoTFirmware.t043')}</h2>

                <div className="iot-contributions">

                    <ul>
                        <li>{t('IoTFirmware.t044')}</li>

                        <li>{t('IoTFirmware.t045')}</li>

                        <li>{t('IoTFirmware.t046')}</li>

                        <li>{t('IoTFirmware.t047')}</li>
                    </ul>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('IoTFirmware.t048')}</span>

                <h2>{t('IoTFirmware.t049')}</h2>

                <p>{t('IoTFirmware.t050')}</p>

                <div className="dm-repository">

                    <span className="dm-repository-status">{t('IoTFirmware.t051')}</span>

                    <h3>{t('IoTFirmware.t052')}</h3>

                    <p>{t('IoTFirmware.t053')}</p>

                    <a
                        className="ma-report-link"
                        href="https://github.com/sidhantsharma24/Binary-Analysis-for-IoT-devices"
                        target="_blank"
                        rel="noopener noreferrer"
                    >{t('IoTFirmware.t054')}</a>

                </div>

            </section>

        </div>
    )
}

export default IoTFirmware