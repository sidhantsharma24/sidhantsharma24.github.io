import { Routes, Route } from 'react-router-dom'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import Skills from './pages/Skills.jsx'
import BackToTop from './components/BackToTop.jsx'

import PageMetadata from './components/PageMetadata.jsx'
import './App.css'

function App() {
    return (
        <>
            <ScrollManager />
            <PageMetadata />
            
            <Navbar />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route
                        path="/projects"
                        element={<ProjectsPage />}
                    />

                    <Route
                        path="/skills"
                        element={<Skills />}
                    />

                    <Route
                        path='/projects/:projectId'
                        element={<ProjectDetail />}
                    />
                </Routes>
            </main>

            <Footer />

            <BackToTop />
        </>
    )
}

export default App