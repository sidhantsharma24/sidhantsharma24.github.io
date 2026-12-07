import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Credentials from './components/Credentials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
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
                <Contact />
            </main>

            <Footer />
        </>
    )
}

export default App