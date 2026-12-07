import { useState, useEffect } from 'react'
import './BackToTop.css'
import { useTranslation } from 'react-i18next'

function BackToTop() {

    const { t } = useTranslation()
    const [visible, setVisible] = useState(false)

    useEffect(() => {

        function handleScroll() {
            setVisible(window.scrollY > 500)
        }

        handleScroll()

        window.addEventListener('scroll', handleScroll, {
            passive: true
        })

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }

    }, [])

    function scrollToTop() {

        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches ? 'instant' : 'smooth'
        })

    }

    return (
        <button
            type="button"
            className={`back-to-top ${visible ? 'visible' : ''}`}
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
            title={t('footer.backToTop')}
            tabIndex={visible ? 0 : -1}
            aria-hidden={!visible}
        >
            ↑
        </button>
    )
}

export default BackToTop