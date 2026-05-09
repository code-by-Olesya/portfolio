import React from 'react'
import Home from './pages/HomePage/Home.jsx'
import About from './pages/AboutPage/About.jsx'
import Contact from './pages/ContactPage/Contact.jsx'
import Projects from './pages/ProjectsPage/Projects.jsx'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <Router>
      <div className='App'>
        <Routers>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contacts' element={<Contact />} />
          <Route path='/projects' element={<Projects />} />
        </Routers>
      </div>
    </Router>
  );
}

export default App;
