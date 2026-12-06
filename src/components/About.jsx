import './About.css'

function About() {
    return (
        <section id="about" className="about">
            <div className="about-container">

                <div className="section-heading">
                    <span className="section-label">01 / Background</span>
                    <h2>About Me</h2>
                </div>

                <div className="about-grid">

                    <div className="about-text">
                        <p>
                            I'm a cybersecurity and IT enthusiast based in
                            Montréal, Canada, with a Master's degree in
                            Information Systems Security from Concordia
                            University.
                        </p>

                        <p>
                            My technical interests span operating systems,
                            computer networks, enterprise infrastructure,
                            malware analysis, reverse engineering and
                            digital forensics.
                        </p>

                        <p>
                            I enjoy understanding how technology works
                            beneath the surface, from low-level programming
                            and memory management to enterprise identity
                            systems and security monitoring.
                        </p>

                        <p>
                            Through independent projects and hands-on
                            experimentation, I cotinue to develop my
                            technical skills by designing, deploying,
                            securing and troubleshooting real-world
                            IT environments.
                        </p>
                    </div>

                    <div className="about-details">

                        <div className="detail-item">
                            <span className="detail-label">Education</span>
                            <h3>M.Eng. Information Systems Security</h3>
                            <p>Concordia University, 2025</p>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Certification</span>
                            <h3>CompTIA Security+</h3>
                            <p>SY0-701 · 2026</p>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Location</span>
                            <h3>Montréal, Québec</h3>
                            <p>Canada</p>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Languages</span>
                            <h3>English & French</h3>
                            <p>Hindi & Punjabi</p>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    )
}

export default About