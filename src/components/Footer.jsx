import './Footer.css'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

function Footer() {

    const { t } = useTranslation()

    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-top">

                    <Link to="/" className="footer-logo">
                        SS
                    </Link>

                    <button
                        type="button"
                        className="footer-back-to-top"
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: 'smooth'
                        })}
                    >
                        {t('footer.backToTop')} ↑
                    </button>

                </div>

                <div className="footer-bottom">

                    <p>
                        © {new Date().getFullYear()} Sidhant Sharma
                    </p>

                    <p>
                        {t('footer.description')}
                    </p>

                </div>

            </div>
        </footer>
    )
}

export default Footer