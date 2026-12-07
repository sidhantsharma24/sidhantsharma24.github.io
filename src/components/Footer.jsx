import './Footer.css'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-top">
                    <Link to="/" className="footer-logo">
                        SS
                    </Link>

                    <button
                        type="button"
                        className="back-to-top"
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: 'smooth'
                        })}
                    >
                        Back to top ↑
                    </button>
                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Sidhant Sharma
                    </p>

                    <p>
                        Designed and built from scratch with React.
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer