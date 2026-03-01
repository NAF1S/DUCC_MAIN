import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import RatingsPage from './pages/RatingsPage'

function HomePage() {
  return (
    <main>
      <Hero />
    </main>
  )
}

function App() {
  return (
    <>
      <Header />
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ratings" element={<RatingsPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
