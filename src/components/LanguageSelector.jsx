import { useTranslation } from 'react-i18next'
import './LanguageSelector.css'

function LanguageSelector() {

    const { t, i18n } = useTranslation()

    const currentLanguage = i18n.resolvedLanguage

    return (
        <div
            className="language-selector"
            role="group"
            aria-label={t('language.label')}
        >

            <button
                type="button"
                lang="en"
                aria-pressed={currentLanguage === 'en'}
                className={currentLanguage === 'en' ? 'active' : ''}
                onClick={() => i18n.changeLanguage('en')}
            >
                EN
            </button>

            <span aria-hidden="true">|</span>

            <button
                type="button"
                lang="fr"
                aria-pressed={currentLanguage === 'fr'}
                className={currentLanguage === 'fr' ? 'active' : ''}
                onClick={() => i18n.changeLanguage('fr')}
            >
                FR
            </button>

        </div>
    )
}

export default LanguageSelector