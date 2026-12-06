import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'

function App() {
    return (
        <>
            <Navbar />

            <main id="home">
                <Hero />
                <About />
            </main>
        </>
    )
}

export default App