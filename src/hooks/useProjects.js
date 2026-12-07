import { useTranslation } from 'react-i18next'
import projects from '../data/projects.js'

function useProjects() {

    const { t } = useTranslation('projects')

    return projects.map(project => {

        const key = `items.${project.id}`

        return {
            ...project,

            title: t(`${key}.title`, {
                defaultValue: project.title
            }),

            headline: t(`${key}.headline`, {
                defaultValue: project.headline
            }),

            description: t(`${key}.description`, {
                defaultValue: project.description
            }),

            category: t(`${key}.category`, {
                defaultValue: project.category
            }),

            status: t(`statuses.${project.status}`, {
                defaultValue: project.status
            }),

            type: t(`types.${project.type}`, {
                defaultValue: project.type
            }),

            technologies: project.technologies.map(technology =>
                t(`technologyNames.${technology}`, {
                    defaultValue: technology
                })
            )
        }
    })
}

export default useProjects