// import { useState } from 'react'
import IntroSection from './components/IntroSection/IntroSection.jsx'
import Biography from './components/Biography/Biography.jsx'
import Discography from './components/Discography/Discography.jsx'
import Filmography from './components/Filmography/Filmography.jsx'
import Gallery from './components/Gallery/Gallery.jsx'
import MemoryWall from './components/MemoryWall/MemoryWall.jsx'
import Footer from './components/Footer/Footer.jsx'

export default function App() {
  return (
    <>
      <IntroSection />
      <Biography />
      <Discography />
      <Filmography />
      <Gallery />
      <MemoryWall />
      <Footer />
    </>
  )
}
