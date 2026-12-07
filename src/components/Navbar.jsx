import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import './Navbar.css'
import ThemeSelector from './ThemeSelector'
import LanguageSelector from './LanguageSelector'

function Navbar() {

    const { t } = useTranslation()
    const [open, setOpen] = useState(false)
    const toggleRef = useRef(null)
    const navRef = useRef(null)
    const location = useLocation()

    useEffect(() => {
        setOpen(false)
    }, [location])

    useEffect(() => {
        const media = window.matchMedia('(max-width: 1024px)')
        function onResize(event) {
            if (!event.matches) setOpen(false)
        }
        media.addEventListener('change', onResize)
        return () => media.removeEventListener('change', onResize)
    }, [])

    useEffect(() => {
        if (!open) return
        function onKey(event) {
            if (event.key === 'Escape') {
                setOpen(false)
                toggleRef.current?.focus()
            }
        }
        function onOutside(event) {
            if (!navRef.current?.contains(event.target)) setOpen(false)
        }
        document.addEventListener('keydown', onKey)
        document.addEventListener('pointerdown', onOutside)
        return () => {
            document.removeEventListener('keydown', onKey)
            document.removeEventListener('pointerdown', onOutside)
        }
    }, [open])

    return (
        <header className="navbar">
            <nav className="nav-container" ref={navRef}>

                <Link to="/" className="nav-brand" onClick={() => setOpen(false)}>
                    SS
                </Link>

                <button
                    ref={toggleRef}
                    type="button"
                    className="nav-toggle"
                    aria-controls="primary-navigation"
                    aria-expanded={open}
                    aria-label={t(open ? 'nav.closeMenu' : 'nav.openMenu')}
                    onClick={() => setOpen(value => !value)}
                >
                    <span aria-hidden="true">{open ? '✕' : '☰'}</span>
                </button>

                <ul id="primary-navigation" className={`nav-links${open ? ' is-open' : ''}`}>
                    <li>
                        <Link to="/" className={location.pathname === "/" && !location.hash ? "active" : undefined} aria-current={location.pathname === "/" && !location.hash ? "page" : undefined} onClick={() => setOpen(false)}>
                            {t('nav.home')}
                        </Link>
                    </li>

                    <li>
                        <Link to="/#about" className={location.pathname === "/" && location.hash === "#about" ? "active" : undefined} aria-current={location.pathname === "/" && location.hash === "#about" ? "location" : undefined} onClick={() => setOpen(false)}>
                            {t('nav.about')}
                        </Link>
                    </li>

                    <li>
                        <NavLink to="/projects" onClick={() => setOpen(false)}>
                            {t('nav.projects')}
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/skills" onClick={() => setOpen(false)}>
                            {t('nav.skills')}
                        </NavLink>
                    </li>

                    <li>
                        <Link to="/#contact" className={location.pathname === "/" && location.hash === "#contact" ? "active" : undefined} aria-current={location.pathname === "/" && location.hash === "#contact" ? "location" : undefined} onClick={() => setOpen(false)}>
                            {t('nav.contact')}
                        </Link>
                    </li>

                    <li className="nav-theme">
                        <ThemeSelector />
                    </li>

                    <li className="nav-language">
                        <LanguageSelector />
                    </li>
                </ul>

            </nav>
        </header>
    )
}

export default Navbar