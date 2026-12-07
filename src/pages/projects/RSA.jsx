import { useTranslation } from 'react-i18next'
import './DunderMifflin.css'
import './MalwareAnalysis.css'
import './RSA.css'

function RSA() {
    const { t } = useTranslation('caseStudies')

    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">{t('RSA.t000')}</span>

                <h2>{t('RSA.t001')}</h2>

                <p>{t('RSA.t002')}</p>

                <p>{t('RSA.t003')}</p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('RSA.t004')}</span>

                <h2>{t('RSA.t005')}</h2>

                <p>{t('RSA.t006')}</p>

                <div className="rsa-equations">

                    <div className="rsa-equation">
                        <span>{t('RSA.t007')}</span>
                        <h3>n = p × q</h3>
                        <p>{t('RSA.t009')}</p>
                    </div>

                    <div className="rsa-equation">
                        <span>{t('RSA.t010')}</span>
                        <h3>φ(n) = (p − 1)(q − 1)</h3>
                        <p>{t('RSA.t012')}</p>
                    </div>

                    <div className="rsa-equation">
                        <span>{t('RSA.t013')}</span>
                        <h3>gcd(e, φ(n)) = 1</h3>
                        <p>{t('RSA.t015')}</p>
                    </div>

                    <div className="rsa-equation">
                        <span>{t('RSA.t016')}</span>
                        <h3>d ≡ e⁻¹ mod φ(n)</h3>
                        <p>{t('RSA.t018')}</p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('RSA.t019')}</span>

                <h2>{t('RSA.t020')}</h2>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>{t('RSA.t021')}</h4>
                        <p>{t('RSA.t022')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('RSA.t023')}</h4>
                        <p>{t('RSA.t024')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('RSA.t025')}</h4>
                        <p>{t('RSA.t026')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('RSA.t027')}</h4>
                        <p>{t('RSA.t028')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('RSA.t029')}</h4>
                        <p>{t('RSA.t030')}</p>
                    </div>

                    <div className="dm-feature">
                        <h4>{t('RSA.t031')}</h4>
                        <p>{t('RSA.t032')}</p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('RSA.t033')}</span>

                <h2>{t('RSA.t034')}</h2>

                <div className="rsa-terminal">

                    <div className="rsa-terminal-header">
                        <span className="rsa-terminal-dot" />
                        <span>{t('RSA.t035')}</span>
                    </div>

                    <pre>
                    {`$ ./build/rsa_program
                    Enter key size (bits): 2048

                    [+] Generating 2048-bit RSA keypair...
                    [+] Exporting keys...
                    [+] RSA key validated successfully.
                    [+] Public key exported to output/public.pem
                    [+] Private key exported to output/private.pem
                    [+] RSA keypair generation complete.

                    $ openssl rsa -in output/private.pem -check -noout
                    Enter pass phrase for output/private.pem:
                    RSA key ok`}
                    </pre>

                </div>

                <div className="rsa-output-grid">

                    <div className="rsa-output">
                        <span>{t('RSA.t036')}</span>
                        <h3>public.pem</h3>
                        <p>{t('RSA.t038')}</p>
                    </div>

                    <div className="rsa-output">
                        <span>{t('RSA.t039')}</span>
                        <h3>private.pem</h3>
                        <p>{t('RSA.t041')}</p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('RSA.t042')}</span>

                <h2>{t('RSA.t043')}</h2>

                <p>{t('RSA.t044')}</p>

                <p>{t('RSA.t045')}</p>

                <div className="rsa-disclaimer">{t('RSA.t046')}</div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">{t('RSA.t047')}</span>

                <h2>{t('RSA.t048')}</h2>

                <div className="dm-repository">

                    <span className="dm-repository-status">{t('RSA.t049')}</span>

                    <h3>{t('RSA.t050')}</h3>

                    <p>
                        C · GMP · MPIR · OpenSSL · GNU Make
                    </p>

                    <a
                        className="ma-report-link"
                        href="https://github.com/sidhantsharma24/RSA"
                        target="_blank"
                        rel="noopener noreferrer"
                    >{t('RSA.t052')}</a>

                </div>

            </section>

        </div>
    )
}

export default RSA