import Hero from '../components/Hero.jsx'
import About from '../components/About.jsx'
import Projects from '../components/Projects.jsx'
import Credentials from '../components/Credentials.jsx'
import Contact from '../components/Contact.jsx'

function Home() {
    return (
        <>
            <Hero />
            <About />
            <Projects />
            <Credentials />
            <Contact />
        </>
    )
}

export default Home