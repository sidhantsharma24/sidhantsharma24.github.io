import { useTranslation } from 'react-i18next'
import useTheme from '../hooks/useTheme'
import './ThemeSelector.css'

function ThemeSelector() {

    const { theme, setTheme } = useTheme()
    const { t } = useTranslation()

    return (
        <div className="theme-selector">

            <select
                aria-label={t('theme.label')}
                value={theme}
                onChange={(event) => setTheme(event.target.value)}
            >
                <option value="light">
                    ☀ {t('theme.light')}
                </option>

                <option value="dark">
                    ☾ {t('theme.dark')}
                </option>

                <option value="system">
                    ◉ {t('theme.system')}
                </option>
            </select>

        </div>
    )
}

export default ThemeSelector