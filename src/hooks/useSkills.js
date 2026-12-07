import { useTranslation } from 'react-i18next'
import skills from '../data/skills.js'

function useSkills() {

    const { t } = useTranslation()

    return skills.map(category => {

        const key = `skills.items.${category.id}`

        return {
            ...category,

            title: t(`${key}.title`, {
                defaultValue: category.title
            }),

            description: t(`${key}.description`, {
                defaultValue: category.description
            }),

            technologies: category.technologies.map(technology =>
                t(`skills.technologyNames.${technology}`, {
                    defaultValue: technology
                })
            )
        }
    })
}

export default useSkills