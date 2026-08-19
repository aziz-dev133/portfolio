import { useState } from "preact/hooks";
// import './app.css'
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/layout/navbar";
import Hero from "./pages/home";
import Aboutme from "./pages/about";
import Projects from "./pages/projects";
import Exp from "./pages/experiences";
import Myinfo from "./pages/Myinfo";
import  Contact  from "./pages/contact";
import Footer from "./ai";
// import Ai from './ai'

export function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Myinfo/>
      <Aboutme />
      <Projects />
      <Exp />
      <Contact/>
      <Footer/>
    </div>
  );
}
