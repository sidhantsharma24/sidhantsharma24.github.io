import './Hero.css'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-container">

                <span className="hero-greeting">
                    Hello, I'm
                </span>

                <h1 className="hero-name">
                    Sidhant Sharma<span>.</span>
                </h1>

                <h2 className="hero-title">
                    Cybersecurity & IT Infrastructure
                </h2>

                <p className="hero-description">
                    M.Eng. in Information Systems Security and
                    CompTIA Security+ certified, with hands-on
                    experience in enterprise IT infrastructure,
                    system administration, hybrid identity
                    management and cybersecurity.
                </p>

                <div className="hero-buttons">
                    <Link to="/projects" className="btn btn-primary">
                        View Projects
                    </Link>

                    <Link to="/#contact" className="btn btn-secondary">
                        Contact Me
                    </Link>
                </div>

                <div className="hero-location">
                    Based in Montréal, Canada
                </div>

            </div>
        </section>
    )
}

export default Hero