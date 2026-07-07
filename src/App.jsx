import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import RoomSection from './components/RoomSection'
import Facilities from './components/Facilities'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 <Navbar />
 <Hero />
 <About />
 <RoomSection />
 <Facilities />
 <Gallery />
 <Contact />
 <Footer />

    </>
  )
}

export default App
