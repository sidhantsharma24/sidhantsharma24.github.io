import dunderMifflinCover from '../assets/projects/dunder-mifflin.jpg'
import malware from '../assets/projects/x64dbg.png'
import mangler from '../assets/projects/mangler-negate.png'
import router from '../assets/projects/tp-link.png'
import pmanageCover from '../assets/projects/vault.png'
import rsaCover from '../assets/projects/rsa.png'

const projects = [
    {
        id: "dunder-mifflin",
        title: "Dunder Mifflin",
        headline: "What would Dunder Mifflin's IT department look like?",
        description: "Building a simulated enterprise infrastructure from scratch.",
        category: "Enterprise IT Infrastructure",
        categories: ["Infrastructure", "Cybersecurity"],
        cover: dunderMifflinCover,
        year: 2026,
        featured: true,
        status: "Ongoing",
        type: "Independent Project",
        path: "/projects/dunder-mifflin",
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
        categories: ["Cybersecurity", "Reverse Engineering"],
        cover: malware,
        year: 2025,
        featured: true,
        status: "Completed",
        type: "Academic Project",
        path: "/projects/malware-analysis",
        technologies: [
            "Reverse Engineering",
            "Static Analysis",
            "Dynamic Analysis",
            "x64dbg"
        ]
    },
    {
        id: "des-security",
        title: "DES Security Evaluation",
        headline: "Revisiting the security of the Data Encryption Standard.",
        description: "An academic investigation into the security properties and limitations of DES.",
        category: "Cryptography & Security Research",
        categories: ["Cybersecurity", "Cryptography"],
        cover: mangler,
        featured: true,
        year: 2025,
        status: "Completed",
        type: "Academic Project",
        path: "/projects/des-security",
        technologies: [
            "Cryptography",
            "DES",
            "Security Research"
        ]
    },
    {
        id: "rsa-key-generator",
        title: "RSA Key Generator",
        headline: "Implementing RSA from scratch in C.",
        description: "An educational implementation of RSA key generation using arbitrary-precision arithmetic.",
        category: "Applied Cryptography",
        categories: ["Cryptography", "Programming"],
        cover: rsaCover,
        year: null,
        featured: false,
        status: "Completed",
        type: "Independent Project",
        path: "/projects/rsa-key-generator",
        github: "https://github.com/sidhantsharma24/RSA",
        technologies: [
            "C",
            "RSA",
            "GMP",
            "OpenSSL",
            "GNU Make",
            "Linux",
            "Windows"
        ]
    },
    {
        id: "pmanage",
        title: "Pmanage",
        headline: "Building a password manager from scratch in C.",
        description: "A credential management utility built from scratch in C, featuring dynamic memory management, custom data structures, binary serialization and defensive programming.",
        category: "Systems Programming",
        categories: ["Programming", "Cybersecurity"],
        cover: pmanageCover,
        year: null,
        featured: false,
        status: "In Development",
        type: "Independent Project",
        path: "/projects/pmanage",
        technologies: [
            'C',
            'GCC',
            'Linux',
            'Memory Management',
            'Binary Serialization',
            'File I/O'
        ],
    },
    {
        id: "iot-firmware",
        title: "IoT Firmware Security Analysis",
        headline: "Investigating security weaknesses in embedded systems.",
        description: "A collaborative security assessment of TP-Link router firmware using automated and manual analysis techniques.",
        category: "Embedded Systems Security",
        categories: ["Cybersecurity", "Reverse Engineering"],
        cover: router,
        year: 2024,
        featured: false,
        status: "Completed",
        type: "Academic Group Project",
        path: "/projects/iot-firmware",
        technologies: [
            "EMBA",
            "Ghidra",
            "Linux",
            "Firmware Analysis"
        ]
    }

]

export default projects