import useTheme from '../hooks/useTheme'
import './ThemeSelector.css'

function ThemeSelector() {

    const { theme, setTheme } = useTheme()

    return (
        <div className="theme-selector">

            <select
                aria-label="Website appearance"
                value={theme}
                onChange={(event) => setTheme(event.target.value)}
            >
                <option value="light">☀ Light</option>
                <option value="dark">☾ Dark</option>
                <option value="system">◉ System</option>
            </select>

        </div>
    )
}

export default ThemeSelector