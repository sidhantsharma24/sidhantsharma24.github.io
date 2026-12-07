import dunderMifflinCover from '../assets/projects/dunder-mifflin.jpg'
import malware from '../assets/projects/x64dbg.png'
import mangler from '../assets/projects/mangler-negate.png'


const projects = [
    {
        id: "dunder-mifflin",
        title: "Dunder Mifflin",
        headline: "What would Dunder Mifflin's IT department look like?",
        description: "Building a simulated enterprise infrastructure from scratch.",
        category: "Enterprise IT Infrastructure",
        cover: dunderMifflinCover,
        year: 2026,
        technologies: [
            "Active Directory",
            "Microsoft Entra ID",
            "Linux",
            "pfSense",
            "Wazuh",
            "QEMU/KVM"
        ]
    },
    {
        id: "malware-analysis",
        title: "Malware Analysis",
        headline: "Understanding malicious software beneath the surface.",
        description: "Exploring malware behavior through static and dynamic analysis.",
        category: "Reverse Engineering",
        cover: malware,
        year: 2025,
        technologies: [
            "Reverse Engineering",
            "Static Analysis",
            "Dynamic Analysis"
        ]
    },
    {
        id: "des-security",
        title: "DES Security Evaluation",
        headline: "Revisiting the security of the Data Encryption Standard.",
        description: "An academic investigation into the security properties and limitations of DES.",
        category: "Cryptography & Security Research",
        cover: mangler,
        year: 2025,
        technologies: [
            "Cryptography",
            "DES",
            "Security Research"
        ]
    }
]

export default projects