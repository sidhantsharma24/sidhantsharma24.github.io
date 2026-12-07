import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'
import ThemeSelector from './ThemeSelector'

function Navbar() {
    return (
        <header className="navbar">
            <nav className="nav-container">

                <Link to="/" className="nav-brand">
                    SS
                </Link>

                <ul className="nav-links">
                    <li>
                        <NavLink to="/" end>Home</NavLink>
                    </li>

                    <li>
                        <Link to="/#about">About</Link>
                    </li>

                    <li>
                        <NavLink to="/projects">Projects</NavLink>
                    </li>

                    <li>
                        <NavLink to="/skills">Skills</NavLink>
                    </li>

                    <li>
                        <Link to="/#contact">Contact</Link>
                    </li>

                    <li>
                        <ThemeSelector />
                    </li>
                </ul>

            </nav>
        </header>
    )
}

export default Navbar