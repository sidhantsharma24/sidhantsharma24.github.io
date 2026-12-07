import './DunderMifflin.css'
import './MalwareAnalysis.css'
import './DESSecurity.css'

import desEcb from '../../assets/projects/des-ecb.png'
import desAttackTree from '../../assets/projects/des-attack-tree.png'
import ImageLightbox from '../../components/ImageLightbox.jsx'
import mangler from '../../assets/projects/mangler.png'

function DESSecurity() {
    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">
                    01 / Overview
                </span>

                <h2>When a Cryptographic Standard Becomes Obsolete.</h2>

                <p>
                    Conducted as part of my graduate studies in
                    Information Systems Security at Concordia
                    University, this research evaluates the security
                    of the Data Encryption Standard (DES), examining
                    its internal design, vulnerabilities and eventual
                    obsolescence.
                </p>

                <p>
                    The objective was to investigate what the decline
                    of DES reveals about evolving cryptographic
                    security requirements, algorithm design and
                    standardization.
                </p>

                <div className="des-research-question">

                    <span>RESEARCH QUESTION</span>

                    <h3>
                        What does the evaluation of DES reveal
                        about evolving standards of cryptographic
                        security?
                    </h3>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    02 / Algorithm Architecture
                </span>

                <h2>Inside the Cipher.</h2>

                <p>
                    The research examines the internal architecture
                    of DES, including its Feistel structure, key
                    schedule, substitution boxes, permutation
                    operations and the Mangler function responsible
                    for confusion and diffusion.
                </p>

                <div className="des-stats">

                    <div className="des-stat">
                        <strong>56</strong>
                        <span>Key length (bits)</span>
                    </div>

                    <div className="des-stat">
                        <strong>64</strong>
                        <span>Block size (bits)</span>
                    </div>

                    <div className="des-stat">
                        <strong>16</strong>
                        <span>Feistel rounds</span>
                    </div>

                    <div className="des-stat">
                        <strong>48</strong>
                        <span>Round key (bits)</span>
                    </div>

                </div>

                <div className="des-diagram">

                    <ImageLightbox
                        src={mangler}
                        alt="Internal architecture of the DES Mangler function"
                        caption="DES Mangler function — Original illustration created for the research report."
                    />

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    03 / Security Evaluation
                </span>

                <h2>Evaluating the Attack Surface.</h2>

                <p>
                    The evaluation combines established security
                    engineering methodologies with a review of
                    historical cryptanalytic research and known
                    implementation weaknesses.
                </p>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>STRIDE Threat Modeling</h4>
                        <p>
                            Evaluated threats associated with DES
                            and its integration into larger
                            information systems using the STRIDE
                            framework.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Attack Tree Analysis</h4>
                        <p>
                            Developed a hierarchical representation
                            of attack strategies targeting DES,
                            including cryptanalysis, brute force,
                            implementation attacks and weak keys.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Cryptanalysis</h4>
                        <p>
                            Examined known cryptanalytic techniques
                            and the impact of increasing computational
                            capabilities on the security of DES.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Implementation Weaknesses</h4>
                        <p>
                            Investigated risks associated with
                            side-channel attacks, insecure modes
                            of operation and implementation-dependent
                            vulnerabilities.
                        </p>
                    </div>

                </div>
                <div className="ma-gallery">

                    <ImageLightbox
                        src={desEcb}
                        alt="Visual demonstration of information leakage in DES ECB mode"
                        caption="Information disclosure — Structural patterns preserved under ECB encryption."
                    />

                    <ImageLightbox
                        src={desAttackTree}
                        alt="Attack tree illustrating different approaches to compromising DES encryption"
                        caption="DES attack tree — Original threat analysis developed for the research report."
                    />

                </div>
            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    04 / Research Conclusions
                </span>

                <h2>Lessons for Modern Cryptography.</h2>

                <div className="dm-capabilities">

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            01
                        </span>

                        <div>
                            <h3>Security Is Not Static</h3>
                            <p>
                                Cryptographic algorithms must be
                                continuously reassessed as computational
                                capabilities and attack techniques evolve.
                            </p>
                        </div>

                    </div>

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            02
                        </span>

                        <div>
                            <h3>Cryptographic Agility</h3>
                            <p>
                                Information systems should support
                                migration between cryptographic
                                algorithms without requiring complete
                                architectural redesign.
                            </p>
                        </div>

                    </div>

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            03
                        </span>

                        <div>
                            <h3>Forward-Thinking Security Design</h3>
                            <p>
                                Transparent standardization,
                                community review and proactive
                                security engineering are essential
                                for long-term cryptographic resilience.
                            </p>
                        </div>

                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    05 / Research Report
                </span>

                <h2>Explore the Full Research.</h2>

                <p>
                    The complete report provides a detailed
                    examination of DES, its internal architecture,
                    threat models, cryptanalytic weaknesses and
                    implications for modern cryptographic standards.
                </p>

                <div className="dm-repository">

                    <span className="dm-repository-status">
                        ● PUBLISHED REPORT
                    </span>

                    <h3>
                        Security Evaluation of the Data Encryption
                        Standard: A Legacy Cipher’s Lessons for
                        Modern Cryptography
                    </h3>

                    <p>
                        INSE 6150 — Graduate Research Project
                        | Concordia University | 2025
                    </p>

                    <a
                        className="ma-report-link"
                        href="https://github.com/sidhantsharma24/DES-security-evaluation"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Report on GitHub ↗
                    </a>

                </div>

            </section>

        </div>
    )
}

export default DESSecurity