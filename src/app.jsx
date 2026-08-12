import { useState } from 'preact/hooks'
// import './app.css'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/layout/navbar'
import Hero from './pages/home'
import Aboutme from './pages/about'
import Projects from './pages/projects'
import Exp from './pages/experiences'
// import Ai from './ai'



export function App() {
  

  return (
    <div>

      <Navbar/>
      <Hero/>
      <Aboutme/>
      <Projects/>
      <Exp/>
      {/* <Ai/> */}
    </div>
  )
}
