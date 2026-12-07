import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useProjects from '../hooks/useProjects.js'

export default function PageMetadata() {
    const { pathname } = useLocation()
    const { t, i18n } = useTranslation()
    const projects = useProjects()
    const french = i18n.resolvedLanguage === 'fr'
    const project = projects.find(item => item.path === pathname)
    let title = french ? 'Sidhant Sharma | Cybersécurité et infrastructure TI' : 'Sidhant Sharma | Cybersecurity & IT Infrastructure'
    let description = french
        ? "Diplômé d'une maîtrise en génie en sécurité des systèmes d'information à Montréal et certifié CompTIA Security+. Découvrez mes projets en cybersécurité, infrastructure TI et programmation système."
        : 'Montréal-based M.Eng. graduate in Information Systems Security and CompTIA Security+ certified. Explore cybersecurity, enterprise IT and systems programming projects.'
    if (project) {
        title = `${project.title} | Sidhant Sharma`
        description = project.description
    } else if (pathname === '/projects') {
        title = `${t('catalogue.title', { ns: 'projects' })} | Sidhant Sharma`
        description = t('catalogue.description', { ns: 'projects' })
    } else if (pathname === '/skills') {
        title = `${t('skills.title')} | Sidhant Sharma`
        description = t('skills.description')
    }
    useEffect(() => {
        document.title = title
        document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }, [title, description])
    return null
}
