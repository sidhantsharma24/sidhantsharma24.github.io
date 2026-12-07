import { useTranslation } from 'react-i18next'
import { education, certifications } from '../data/credentials.js'

function useCredentials() {

    const { t } = useTranslation()

    const localizedEducation = education.map(item => {

        const key = `credentials.educationItems.${item.id}`

        return {
            ...item,

            institution: t(`${key}.institution`, {
                defaultValue: item.institution
            }),

            degree: t(`${key}.degree`, {
                defaultValue: item.degree
            }),

            field: t(`${key}.field`, {
                defaultValue: item.field
            }),

            location: t(`${key}.location`, {
                defaultValue: item.location
            })
        }
    })

    const localizedCertifications = certifications.map(item => {

        const key = `credentials.certificationItems.${item.id}`

        return {
            ...item,

            issued: t(`${key}.issued`, {
                defaultValue: item.issued
            })
        }
    })

    return {
        education: localizedEducation,
        certifications: localizedCertifications
    }
}

export default useCredentials