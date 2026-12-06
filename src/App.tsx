import React, { Suspense, lazy } from 'react'
import { Box } from '@mui/material'
import { BrowserRouter as Router, Route, Routes } from 'react-router'

// pages
import Home from './components/Home'
const About = lazy(() => import('./components/About'))
const Contact = lazy(() => import('./components/Contact'))
const Skills = lazy(() => import('./components/Skills'))
const Experience = lazy(() => import('./components/Experience'))
const Photography = lazy(() => import('./components/Photography'))
const NotFound = lazy(() => import('./components/NotFound'))

// components
import Header from './components/Header'
import Footer from './components/Footer'
import DocumentMeta from './components/DocumentMeta'
import ScrollToTop from './components/ScrollToTop'

//Styles
import './static/css/styles.css'

const App: React.FC = () => {
    return (
        <Router>
            <ScrollToTop />
            <DocumentMeta />
            <Box
                sx={{
                    minHeight: '100vh',
                    '@supports (min-height: 100dvh)': {
                        minHeight: '100dvh',
                    },
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                <Header />
                <Box sx={{ flex: '1 1 auto', width: '100%' }}>
                    <Suspense fallback={null}>
                        <Routes>
                            <Route path='/about' element={<About />} />
                            <Route
                                path='/experience'
                                element={<Experience />}
                            />
                            <Route path='/contact' element={<Contact />} />
                            <Route path='/' element={<Home />} />
                            <Route path='/skills' element={<Skills />} />
                            <Route
                                path='/photography'
                                element={<Photography />}
                            />
                            <Route path='*' element={<NotFound />} />
                        </Routes>
                    </Suspense>
                </Box>
                <Footer />
            </Box>
        </Router>
    )
}

export default App
