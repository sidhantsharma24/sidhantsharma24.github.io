import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Credentials from './components/Credentials.jsx'
import './App.css'

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <About />
                <Projects />
                <Credentials />
            </main>
        </>
    )
}

export default App