import './App.css'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'

function App() {
    return (
        <>
            <Navbar />

            <main id="home">
                <Hero />
            </main>
        </>
    )
}

export default App