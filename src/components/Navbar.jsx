import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import './Navbar.css'
import ThemeSelector from './ThemeSelector'
import LanguageSelector from './LanguageSelector'

function Navbar() {

    const { t } = useTranslation()

    return (
        <header className="navbar">
            <nav className="nav-container">

                <Link to="/" className="nav-brand">
                    SS
                </Link>

                <ul className="nav-links">
                    <li>
                        <NavLink to="/" end>
                            {t('nav.home')}
                        </NavLink>
                    </li>

                    <li>
                        <Link to="/#about">
                            {t('nav.about')}
                        </Link>
                    </li>

                    <li>
                        <NavLink to="/projects">
                            {t('nav.projects')}
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/skills">
                            {t('nav.skills')}
                        </NavLink>
                    </li>

                    <li>
                        <Link to="/#contact">
                            {t('nav.contact')}
                        </Link>
                    </li>

                    <li>
                        <ThemeSelector />
                    </li>

                    <li>
                        <LanguageSelector />
                    </li>
                </ul>

            </nav>
        </header>
    )
}

export default Navbar