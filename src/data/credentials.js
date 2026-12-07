import concordiaLogo from '../assets/credentials/concordia.png'
import chitkaraLogo from '../assets/credentials/cu.svg'
import securityPlusBadge from '../assets/credentials/security.png'

export const education = [
    {
        id: "concordia",
        institution: "Concordia University",
        degree: "Master of Engineering (M.Eng.)",
        field: "Information Systems Security",
        location: "Montréal, Canada",
        period: "2023 — 2025",
        logo: concordiaLogo
    },
    {
        id: "chitkara",
        institution: "Chitkara University",
        degree: "Bachelor of Engineering",
        field: "Computer Science and Engineering",
        location: "India",
        period: "2019 - 2023",
        logo: chitkaraLogo
    }
]

export const certifications = [
    {
        id: "security-plus",
        name: "CompTIA Security+",
        issuer: "CompTIA",
        exam: "SY0-701",
        issued: "May 2026",
        badge: securityPlusBadge,
        credentialUrl: "https://www.credly.com/badges/eefead94-f197-4eab-94fd-7802edda5299/public_url"
    }
]