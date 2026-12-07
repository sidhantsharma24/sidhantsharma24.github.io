import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-top">
                    <a href="#home" className="footer-logo">
                        SS
                    </a>

                    <a href="#home" className="back-to-top">
                        Back to top ↑
                    </a>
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