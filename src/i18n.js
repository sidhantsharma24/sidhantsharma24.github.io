import enCaseStudies from './locales/en/caseStudies.json'
import frCaseStudies from './locales/fr/caseStudies.json'
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import enProjects from './locales/en/projects.json'
import frProjects from './locales/fr/projects.json'

import en from './locales/en/translation.json'
import fr from './locales/fr/translation.json'

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: {
                translation: en,
                projects: enProjects,
                caseStudies: enCaseStudies
            },
            fr: {
                translation: fr,
                projects: frProjects,
                caseStudies: frCaseStudies
            }
        },

    ns: ['translation', 'projects', 'caseStudies'],
    defaultNS: 'translation',

        supportedLngs: ['en', 'fr'],
        fallbackLng: 'en',
        load: 'languageOnly',

        detection: {
            order: ['localStorage', 'navigator'],
            caches: ['localStorage'],
            lookupLocalStorage: 'portfolio-language'
        },

        interpolation: {
            escapeValue: false
        }
    })

function updateDocumentLanguage(language) {
    document.documentElement.lang = language

}

i18n.on('languageChanged', updateDocumentLanguage)

updateDocumentLanguage(i18n.resolvedLanguage || 'en')

export default i18n