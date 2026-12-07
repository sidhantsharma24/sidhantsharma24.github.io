import { useState, useEffect } from 'react'

function useTheme() {

    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('theme')

        return ['light', 'dark', 'system'].includes(saved)
            ? saved
            : 'system'
    })

    useEffect(() => {

        const mediaQuery = window.matchMedia(
            '(prefers-color-scheme: dark)'
        )

        function applyTheme() {

            const resolvedTheme = theme === 'system'
                ? (mediaQuery.matches ? 'dark' : 'light')
                : theme

            document.documentElement.dataset.theme = resolvedTheme
        }

        applyTheme()

        localStorage.setItem('theme', theme)

        mediaQuery.addEventListener('change', applyTheme)

        return () => {
            mediaQuery.removeEventListener('change', applyTheme)
        }

    }, [theme])

    return { theme, setTheme }
}

export default useTheme