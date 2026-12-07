import './DunderMifflin.css'
import './IoTFirmware.css'
import './MalwareAnalysis.css'

function IoTFirmware() {
    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">
                    01 / Overview
                </span>

                <h2>Security Beneath the Firmware.</h2>

                <p>
                    Conducted as part of the Internet of Things
                    Security course at Concordia University, this
                    collaborative academic project investigates
                    binary code analysis and vulnerability
                    identification in embedded IoT devices.
                </p>

                <p>
                    The project combines a literature survey of
                    firmware security analysis techniques with a
                    practical security assessment of TP-Link router
                    firmware using automated analysis and reverse
                    engineering tools.
                </p>

                <div className="iot-target">

                    <span className="iot-target-label">
                        ANALYSIS TARGET
                    </span>

                    <h3>TP-Link TL-WR1042ND v1</h3>

                    <div className="iot-target-details">

                        <div>
                            <span>Device type</span>
                            <strong>Wireless Router</strong>
                        </div>

                        <div>
                            <span>Firmware version</span>
                            <strong>130923</strong>
                        </div>

                        <div>
                            <span>Analysis environment</span>
                            <strong>Linux</strong>
                        </div>

                        <div>
                            <span>Primary analysis tool</span>
                            <strong>EMBA</strong>
                        </div>

                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    02 / Analysis Methodology
                </span>

                <h2>From Firmware to Findings.</h2>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>Firmware Extraction</h4>
                        <p>
                            Acquisition and extraction of the
                            firmware image to examine embedded
                            filesystems, executables and
                            configuration files.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Automated Security Assessment</h4>
                        <p>
                            Utilization of EMBA to identify
                            potentially insecure configurations,
                            weak credentials, vulnerable
                            components and unsafe code patterns.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Binary Reverse Engineering</h4>
                        <p>
                            Examination of extracted executables
                            using Ghidra to investigate assembly
                            code and potentially unsafe function
                            references.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Vulnerability Intelligence</h4>
                        <p>
                            Team-developed Python automation
                            for enriching vulnerability findings
                            with CVE information and associated
                            remediation references.
                        </p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    03 / Research Findings
                </span>

                <h2>Identifying Embedded Security Risks.</h2>

                <div className="iot-stats">

                    <div className="iot-stat">
                        <strong>53</strong>
                        <span>Shell script findings</span>
                    </div>

                    <div className="iot-stat">
                        <strong>15</strong>
                        <span>Shell scripts flagged</span>
                    </div>

                    <div className="iot-stat">
                        <strong>4</strong>
                        <span>File permission findings</span>
                    </div>

                </div>

                <div className="dm-capabilities">

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            01
                        </span>

                        <div>
                            <h3>Insecure Script Patterns</h3>
                            <p>
                                Automated analysis identified
                                potentially insecure coding
                                practices across embedded
                                shell scripts.
                            </p>
                        </div>

                    </div>

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            02
                        </span>

                        <div>
                            <h3>Weak Credential Security</h3>
                            <p>
                                The team demonstrated the
                                recovery of a weak password
                                using John the Ripper during
                                the firmware assessment.
                            </p>
                        </div>

                    </div>

                    <div className="dm-capability">

                        <span className="dm-capability-number">
                            03
                        </span>

                        <div>
                            <h3>Potentially Unsafe Functions</h3>
                            <p>
                                Binary inspection identified
                                references to potentially unsafe
                                functions requiring further
                                investigation.
                            </p>
                        </div>

                    </div>

                </div>

                <p className="iot-findings-note">
                    Automated findings represent potential
                    security weaknesses and do not necessarily
                    establish independently verified,
                    exploitable vulnerabilities.
                </p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    04 / Individual Contributions
                </span>

                <h2>My Role in the Project.</h2>

                <div className="iot-contributions">

                    <ul>
                        <li>
                            Researched and proposed EMBA as
                            the primary firmware security
                            analysis framework.
                        </li>

                        <li>
                            Acquired the target firmware and
                            performed automated security
                            assessments in a Linux environment.
                        </li>

                        <li>
                            Examined extracted firmware
                            components and generated
                            analysis reports.
                        </li>

                        <li>
                            Investigated potentially unsafe
                            binary functions using Ghidra
                            and assembly-level inspection.
                        </li>
                    </ul>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    05 / Project Documentation
                </span>

                <h2>Explore the Research.</h2>

                <p>
                    The original academic presentation documents
                    the literature survey, firmware analysis
                    methodology, security findings and binary
                    reverse engineering process undertaken
                    during this collaborative project.
                </p>

                <div className="dm-repository">

                    <span className="dm-repository-status">
                        ● PUBLISHED PRESENTATION
                    </span>

                    <h3>
                        Binary Code Analysis for IoT Devices
                    </h3>

                    <p>
                        INSE 6540 — Internet of Things Security
                        | Concordia University | August 2024
                    </p>

                    <a
                        className="ma-report-link"
                        href="https://github.com/sidhantsharma24/Binary-Analysis-for-IoT-devices"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Presentation on GitHub ↗
                    </a>

                </div>

            </section>

        </div>
    )
}

export default IoTFirmware